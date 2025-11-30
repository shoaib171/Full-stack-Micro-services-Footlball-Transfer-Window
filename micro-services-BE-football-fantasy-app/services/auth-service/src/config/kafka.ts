import { Kafka } from 'kafkajs';
import { env } from '../config/env.js';
const kafka = new Kafka({
  clientId: env.KAFKA_CLIENT_ID || 'ffom-auth',
  brokers: [env.KAFKA_BROKER || 'broker:29092'],
});
const producer = kafka.producer();

let ready = false;
export async function ensureProducer() {
  if (!ready) {
    await producer.connect();
    ready = true;
  }
}

export async function publishUserRegistered(payload: { userId: string; email: string }) {
  await ensureProducer();
  await producer.send({
    topic: 'user.registered',
    messages: [
      {
        key: payload.userId,
        value: JSON.stringify(payload),
        headers: { 'content-type': 'application/json' },
      },
    ],
  });
}
