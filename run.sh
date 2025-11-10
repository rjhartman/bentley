#!/usr/bin/env bash

start() {
    deno --allow-env --allow-net --allow-read --allow-ffi bin/entrypoint.ts
}

db:push() {
    deno run -A npm:prisma db push
}

"$@"