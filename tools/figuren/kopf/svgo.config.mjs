export default {
  multipass: false,
  floatPrecision: 1,
  plugins: [
    {
      name: 'convertPathData',
      params: {
        floatPrecision: 1,
        makeArcs: false,
        curveSmoothShorthands: false,
        straightCurves: false,
        convertToQ: false,
        convertToZ: true,
        forceAbsolutePath: false,
      },
    },
    'cleanupNumericValues',
    'removeComments',
  ],
};
