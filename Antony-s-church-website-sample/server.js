// Production entry point for Hostinger.
process.env.NODE_ENV='production'
require('./backend/server.cjs').launch()
