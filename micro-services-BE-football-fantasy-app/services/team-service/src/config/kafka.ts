import { Kafka } from 'kafkajs';
import { env } from '../config/env.js';

const kafka = new Kafka({
  clientId: env.KAFKA_CLIENT_ID || 'ffom-team',
  brokers: [env.KAFKA_BROKER || 'broker:29092'],
});

export const consumer = kafka.consumer({ groupId: 'team-provisioners' });

export async function connectConsumer() {
  await consumer.connect();
}
