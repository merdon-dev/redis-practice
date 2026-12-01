const { Queue } = require("bullmq");

const notificationQueue = new Queue("order-notification", {
  connection: {
    host: "127.0.0.1",
    port: 6379,
  },
});

async function main() {
  const job = await notificationQueue.add(
    "order-notification",
    {
      orderId: "ORD-001",
      customerEmail: "testuser@example.com",
    },
    {
      attempts: 3,
      backoff: {
        type: "exponential",
        delay: 1000,
      },
    },
  );
  console.log("Initial state:", await job.getState());

  console.log("Job added", job.id);

  await notificationQueue.close();
}

main().catch(console.error);
