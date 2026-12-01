const { Worker } = require("bullmq");

const worker = new Worker(
  "order-notification",
  async (job) => {
    console.log("Processing attempt:", job.attemptsMade + 1);
    console.log("Order:", job.data.orderId);
    console.log("Processing job:", job.id);
    await new Promise((resolve) => setTimeout(resolve, 2000));

    // Simulate a failed email attempt
    // throw new Error("Email provider temporarily unavailable");
  },
  {
    connection: {
      host: "127.0.0.1",
      port: 6379,
    },
  },
);

worker.on("completed", (job) => {
  console.log("Job completed:", job.id);
});

worker.on("failed", (job, error) => {
  console.log("Attempt failed for job:", job?.id, error.message);
});

worker.on("error", (error) => {
  console.error("Worker error:", error.message);
});
