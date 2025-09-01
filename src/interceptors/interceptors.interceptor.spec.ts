/* eslint-disable prettier/prettier */
import { LoggingInterceptor } from './logging.interceptor';

describe('InterceptorsInterceptor', () => {
  it('should be defined', () => {
    expect(new LoggingInterceptor()).toBeDefined();
  });
});
