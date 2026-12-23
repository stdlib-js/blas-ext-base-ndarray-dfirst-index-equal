/** @license Apache-2.0 */

'use strict';

/**
* Return the index of the first element in a one-dimensional double-precision floating-point ndarray equal to a corresponding element in another one-dimensional double-precision floating-point ndarray.
*
* @module @stdlib/blas-ext-base-ndarray-dfirst-index-equal
*
* @example
* var Float64Vector = require( '@stdlib/ndarray-vector-float64' );
* var GenericTensor0D = require( '@stdlib/ndarray-tensor0d-generic' );
* var dfirstIndexEqual = require( '@stdlib/blas-ext-base-ndarray-dfirst-index-equal' );
*
* var x = new Float64Vector( [ 1.0, 2.0, 3.0, 4.0 ] );
* var y = new Float64Vector( [ 0.0, 0.0, 3.0, 0.0 ] );
*
* var fromIndex = new GenericTensor0D( 0 );
*
* var idx = dfirstIndexEqual( [ x, y, fromIndex ] );
* // returns 2
*/

// MODULES //

var main = require( './main.js' );


// EXPORTS //

module.exports = main;
