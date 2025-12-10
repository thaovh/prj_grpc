import { registerAs } from '@nestjs/config';

export default registerAs('grpc', () => ({
  // Add new service configurations here
  // Example:
  // products: {
  //   url: process.env.PRODUCTS_SVC_URL || 'products-svc',
  //   port: process.env.PRODUCTS_SVC_PORT || '50051',
  // },
}));
