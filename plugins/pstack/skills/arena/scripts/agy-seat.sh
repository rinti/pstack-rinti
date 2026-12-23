#!/bin/sh
# Runs one panel seat through the Antigravity CLI and prints its reply.
# Usage: agy-seat.sh [-r] [-e <level>] <model> <dir> <prompt-file>
#   -r  the seat only reads: file writes and shell commands are denied
#   -e  reasoning effort, passed to agy
# <model> is an ID from `agy models`, that ID without its effort suffix, or the
# name after "Gemini", such as neon.
# Exits nonzero when the seat produced no reply.
set -eu
usage() { echo "usage: agy-seat.sh [-r] [-e <level>] <model> <dir> <prompt-file>" >&2; exit 2; }
settings='{"permissions":{"allow":["command(*)"]}}'
effort=
while getopts re: opt; do
  case $opt in
    r) settings='{"permissions":{"deny":["write_file(*)","command(*)"]}}' ;;
    e) effort=$OPTARG ;;
    *) usage ;;
  esac
done
shift $((OPTIND - 1))
[ $# -eq 3 ] || usage
prompt=$(cat "$3")
# agy denies writes in its own folder when the path to it holds a symlink, as
# /tmp does on macOS.
cd -P "$2"

listed=$(agy models)
model=$(printf '%s\n' "$listed" | awk -F '\t' -v want="$1" '
  NF == 2 {
    base = $1; sub(/-(low|medium|high|xhigh|max)$/, "", base)
    name = tolower($2); sub(/ *\(.*$/, "", name)
    if ($1 == want) exact = $1
    if (base == want || name == "gemini " tolower(want)) if (!seen[base]++) found = found (found ? " " : "") base
  }
  END { print exact ? exact : found }')
case $model in
  '') echo "agy-seat.sh: agy lists no model '$1'; run 'agy models'" >&2; exit 1 ;;
  *' '*) echo "agy-seat.sh: '$1' matches several models: $model" >&2; exit 1 ;;
esac

reply=$(agy --model "$model" ${effort:+--effort "$effort"} --settings "$settings" --print "$prompt" </dev/null)
# agy exits 0 with no reply when it denies a tool the seat needed.
[ -n "$reply" ] || { echo "agy-seat.sh: the seat on $model gave no reply" >&2; exit 1; }
printf '%s\n' "$reply"
