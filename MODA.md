# Moda internal fork

The moda branch includes the upstream release recorded in upstream.json. Upgrade from a stable upstream release, migrate the local
changes by feature and verify Studio before issuing an internal tag.

npm-payload.json lists the reviewed package payload. Generated upstream files
used by Studio are kept with the source so tagging does not regenerate them
through upstream lifecycle hooks. A tag of the form
`v<upstream-version>-moda.<revision>` publishes one npm archive and a manifest
containing source revision and SHA-256. Studio pins the tagged artifact.

## Studio GPU layout in 0.9.18

The CPU tree retains eight words per node. Each GPU node occupies sixteen
words with left and right bounds, metadata at words 12 and 13 and padding.
Keep Studio's Rust encoder, refit, upload offsets and shapecast WGSL in sync.
Run product-rust-bvh and product-rust-shader-library in Studio before tagging.
