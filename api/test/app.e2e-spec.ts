import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { AppModule } from './../src/app.module';
import { describe, it, expect, beforeAll, afterAll } from 'vitest';

describe('MajiTrack E2E Tests', () => {
  let app: INestApplication;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    app.setGlobalPrefix('api/v1'); // Match your main.ts setup
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  it('should return 404 for an unknown route (E2E Sanity Check)', async () => {
    // Use await and the explicit request import
    const response = await request(app.getHttpServer()).get('/api/v1/unknown-route');
    expect(response.status).toBe(404);
  });
});
