# Changelog

## Unreleased

### Deprecated

The npm entry point `logan-logger/deno`, the `isDeno()` helper and first-class
Deno runtime support are deprecated in 2.x. Removal is targeted for October
2027 in the next major release. Applications that need the current Deno
behavior can pin `logan-logger@2` or `jsr:@logan/logger@2`. JSR publishing
will continue. See the [migration guide](./docs/runtimes.md#deno).
