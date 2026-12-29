import { pipelineWgsl, pipelineWgslFn } from '../webgpu/nodes/WGSLTagFnNode.js';
/** @import { BVHComputeData } from './BVHComputeData.js' */
import { wgslFn, wgsl } from 'three/tsl';
import { rayStruct, bvhNodeBoundsStruct } from './tsl/structs.js';

/** @deprecated Use {@link BVHComputeData} instead. */
export const constants = pipelineWgsl(4, ["\n\n\tconst BVH_STACK_DEPTH = 60u;\n\tconst INFINITY = 1e20;\n\tconst TRI_INTERSECT_EPSILON = 1e-5;\n\n"], [], []);

/** @deprecated Use {@link BVHComputeData} instead. */
export const intersectionResultStruct = pipelineWgsl(5, ["\n\tstruct IntersectionResult {\n\t\tindices: vec4u,\n\t\tnormal: vec3f,\n\t\tdidHit: bool,\n\t\tbarycoord: vec3f,\n\t\tside: f32,\n\t\tdist: f32,\n\t};\n"], [], []);

/** @deprecated Use {@link BVHComputeData} instead. */
export const getVertexAttribute = pipelineWgslFn(6, ["\n\n\tfn getVertexAttribute(\n\t\tbarycoord: vec3f,\n\t\tindices: vec3u,\n\t\tattributeBuffer: ptr<storage, array<vec3f>, read>\n\t) -> vec3f {\n\n\t\tlet n0 = attributeBuffer[ indices.x ];\n\t\tlet n1 = attributeBuffer[ indices.y ];\n\t\tlet n2 = attributeBuffer[ indices.z ];\n\t\treturn barycoord.x * n0 + barycoord.y * n1 + barycoord.z * n2;\n\n\t}\n\n"], [], []);

/** @deprecated Use {@link BVHComputeData} instead. */
export const intersectsBounds = pipelineWgslFn(7, ["\n\n\tfn intersectsBounds(\n\t\tray: Ray,\n\t\tbounds: BVHBoundingBox,\n\t\tdist: ptr<function, f32>\n\t) -> bool {\n\n\t\tlet boundsMin = vec3( bounds.min[0], bounds.min[1], bounds.min[2] );\n\t\tlet boundsMax = vec3( bounds.max[0], bounds.max[1], bounds.max[2] );\n\n\t\tlet invDir = 1.0 / ray.direction;\n\t\tlet tMinPlane = ( boundsMin - ray.origin ) * invDir;\n\t\tlet tMaxPlane = ( boundsMax - ray.origin ) * invDir;\n\n\t\tlet tMinHit = vec3f(\n\t\t\tmin( tMinPlane.x, tMaxPlane.x ),\n\t\t\tmin( tMinPlane.y, tMaxPlane.y ),\n\t\t\tmin( tMinPlane.z, tMaxPlane.z )\n\t\t);\n\n\t\tlet tMaxHit = vec3f(\n\t\t\tmax( tMinPlane.x, tMaxPlane.x ),\n\t\t\tmax( tMinPlane.y, tMaxPlane.y ),\n\t\t\tmax( tMinPlane.z, tMaxPlane.z )\n\t\t);\n\n\t\tlet t0 = max( max( tMinHit.x, tMinHit.y ), tMinHit.z );\n\t\tlet t1 = min( min( tMaxHit.x, tMaxHit.y ), tMaxHit.z );\n\n\t\t( *dist ) = max( t0, 0.0 );\n\n\t\treturn t1 >= ( *dist );\n\n\t}\n\n"], [], [ rayStruct, bvhNodeBoundsStruct ]);
