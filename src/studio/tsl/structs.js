import { StructTypeNode } from 'three/webgpu';

export { bvhNodeBoundsStruct, bvhNodeStruct, rayStruct, rayIntersectionResultStruct, pointQueryResultStruct } from '../../webgpu/tsl/structs.js';

export const transformStruct = new StructTypeNode( {
	matrixWorld: 'mat4x4f',
	inverseMatrixWorld: 'mat4x4f',
	visible: 'uint',
	_alignment0: 'uint',
	_alignment1: 'uint',
	_alignment2: 'uint',
}, 'TransformStruct' );
