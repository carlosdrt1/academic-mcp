import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { McpModule } from '@nestjs/mcp';
import { NeabiModule } from './modules/neabi/neabi.module.js';

@Module({
  imports: [
    McpModule.forRoot({
      name: 'academic-mcp',
      version: '1.0.0',
    }),
    ConfigModule.forRoot({ isGlobal: true }),
    NeabiModule,
  ],
})
export class AppModule {}
