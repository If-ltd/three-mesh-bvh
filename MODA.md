# Moda internal fork

The moda branch includes the upstream release recorded in upstream.json. Upgrade from a stable upstream release, migrate the local
changes by feature and verify Studio before issuing an internal tag.

npm-payload.json lists the reviewed package payload. Generated upstream files
used by Studio are kept with the source so tagging does not regenerate them
through upstream lifecycle hooks. A tag of the form
`v<upstream-version>-moda.<revision>` publishes one npm archive and a manifest
containing source revision and SHA-256. Studio pins the tagged artifact.

## Studio GPU layout in 0.10.1

The upstream WebGPU entry uses asynchronous updates, object records and packed geometry.
The Studio entry shares the CPU tree, cluster builder, BVH node packing and shader bindings.
It keeps separate index, vertex and transform buffers for the Rust shader library and the native worker.
GPU nodes contain sixteen 32-bit words, with metadata at words 12 and 13.
Run product-rust-bvh and product-rust-shader-library in Studio before tagging.
