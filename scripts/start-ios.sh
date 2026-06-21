#!/bin/bash
# Avoid hangs from iCloud-synced Documents + network calls during dev startup.
export EXPO_OFFLINE=1
export EXPO_NO_TELEMETRY=1
export WATCHMAN_DISABLE=1
export CI=1

cd "$(dirname "$0")/.."
exec npx expo start --tunnel "$@"
