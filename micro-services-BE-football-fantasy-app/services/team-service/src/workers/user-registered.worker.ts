import { consumer } from '../config/kafka.js';
import { logger } from '../config/logger.js';
import { provisionTeamForUser } from '../workers_provision/provision-team.js';

const TOPIC = 'user.registered';

export async function startUserRegisteredWorker() {
  await consumer.subscribe({ topic: TOPIC, fromBeginning: false });

  await consumer.run({
    eachMessage: async ({ message }) => {
      try {
        if (!message.value) return;
        const evt = JSON.parse(message.value.toString()) as {
          userId: string;
          email: string;
          occurredAt?: string;
        };
        logger.info({ evt }, 'user.registered received');
        await provisionTeamForUser(evt.userId, evt.email);
      } catch (err) {
        logger.error({ err, raw: message.value?.toString() }, 'user.registered handler failed');
      }
    },
  });

  logger.info({ topic: TOPIC }, 'user.registered worker started');
}
