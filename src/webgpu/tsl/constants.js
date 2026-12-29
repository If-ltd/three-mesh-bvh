import { ConstNode } from 'three/webgpu';

export const MAX_BVH_STACK_DEPTH = 60;
export const BVH_STACK_DEPTH = /* @__PURE__ */ new ConstNode( MAX_BVH_STACK_DEPTH, 'uint' );
