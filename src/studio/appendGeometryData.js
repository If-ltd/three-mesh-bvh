/** @import { StructTypeNode } from 'three/webgpu' */
/** @import { BVHComputeData } from './BVHComputeData.js' */
import { Vector4 } from 'three';

const _def = new Vector4();
const _vec = new Vector4();

/**
 * Writes a BVH's interleaved per-vertex attributes into the shared attribute buffer, filling missing
 * attributes with their defaults and applying bone transforms for skinned meshes.
 *
 * @private
 * @param {Object} bvh
 * @param {{vertexStart:number,vertexCount:number}} range
 * @param {number} writeOffset
 * @param {ArrayBuffer} target
 * @param {StructTypeNode} attributeStruct
 * @param {BVHComputeData} bvhData - Provides per-attribute defaults via `getDefaultAttributeValue`.
 */
export function appendGeometryData( bvh, range, writeOffset, target, attributeStruct, bvhData ) {

	// if "mesh" is present then it is assumed to be a SkinnedMeshBVH
	const { geometry, mesh = null } = bvh;
	const { vertexStart, vertexCount } = range;
	const attributesBufferF32 = new Float32Array( target );
    if ( bvhData.studioBvh ) {

        const attributeList = attributeStruct.membersLayout.map( ( { name } ) => {
            const attr = geometry.attributes[ name ];
            bvhData.getDefaultAttributeValue( name, _def );
            const defaults = _def.toArray();
            const transformed = mesh && [ 'position', 'normal', 'tangent' ].includes( name );
            const components = attr ? ( transformed ? 4 : attr.itemSize ) : 0;
            const values = new Float64Array( vertexCount * components );
            const getters = [ 'getX', 'getY', 'getZ', 'getW' ];
            for ( let i = 0; attr && i < vertexCount; i ++ ) {
                if ( transformed ) {
                    _vec.set( ...defaults );
                    for ( let c = 0; c < attr.itemSize; c ++ ) _vec.setComponent( c, attr[ getters[ c ] ]( i + vertexStart ) );
                    mesh.applyBoneTransform( i + vertexStart, _vec );
                    _vec.toArray( values, i * 4 );
                } else {
                    for ( let c = 0; c < components; c ++ ) values[ i * components + c ] = attr[ getters[ c ] ]( i + vertexStart );
                }
            }
            return { components, defaults, values };
        } );
        attributesBufferF32.set( bvhData.studioBvh.packGeometry( vertexCount, attributeStruct.getLength(), attributeList ), writeOffset * attributeStruct.getLength() );
        return;

    }
	const attrStructLength = attributeStruct.getLength();
	attributeStruct.membersLayout.forEach( ( { name }, interleavedOffset ) => {

		// TODO: we should be able to have access to memory layout offsets here via the struct
		// API but it's not currently available.
		const attr = geometry.attributes[ name ];
		bvhData.getDefaultAttributeValue( name, _def );

		for ( let i = 0; i < vertexCount; i ++ ) {

			if ( attr ) {

				_vec.fromBufferAttribute( attr, i + vertexStart );

				switch ( attr.itemSize ) {

					case 1:
						_vec.y = _def.y;
						_vec.z = _def.z;
						_vec.w = _def.w;
						break;
					case 2:
						_vec.z = _def.z;
						_vec.w = _def.w;
						break;
					case 3:
						_vec.w = _def.w;
						break;

				}

				if ( mesh && ( name === 'position' || name === 'normal' || name === 'tangent' ) ) {

					mesh.applyBoneTransform( i + vertexStart, _vec );

				}

			} else {

				_vec.copy( _def );

			}

			_vec.toArray( attributesBufferF32, ( writeOffset + i ) * attrStructLength + interleavedOffset * 4 );

		}

	} );

}
