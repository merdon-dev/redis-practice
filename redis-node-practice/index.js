const express = require("express");
const { createClient } = require("redis");
require("dotenv").config();

const app = express();
app.use(express.json());

const redis = createClient({
  url: process.env.REDIS_URL || "redis://localhost:6379",
});

redis.on("error", (error) => {
  console.error("Redis error:", error.message);
});

async function startServer() {
  await redis.connect();

  app.get("/health", (req, res) => {
    res.json({ status: "ok" });
  });
  // Simulated database
  const products = {
    123: {
      id: "123",
      name: "Custom Poster",
      price: 1200,
    },
  };

  const inFlight = new Map();

  app.get("/products/:id", async (req, res) => {
    const { id } = req.params;
    const cacheKey = `product:${id}`;

    // Simulated database lookup
    const getProductFromDatabase = async () => products[id] ?? null;

    // Try Redis, but don't let a cache failure
    // prevent a database read.
    try {
      const cachedProduct = await redis.get(cacheKey);

      if (cachedProduct !== null) {
        console.log("CACHE HIT:", cacheKey);

        return res.json({
          source: "redis",
          product: JSON.parse(cachedProduct),
        });
      }

      console.log("CACHE MISS:", cacheKey);
    } catch (error) {
      console.error("Redis unavailable; bypassing cache:", error.message);
    }

    let pending = inFlight.get(cacheKey);

    if (!pending) {
      pending = (async () => {
        try {
          // Simulate a slow database query
          await new Promise((resolve) => setTimeout(resolve, 500));

          const product = await getProductFromDatabase();

          if (!product) return null;

          await redis.set(cacheKey, JSON.stringify(product), {
            EX: 60,
          });

          return product;
        } finally {
          inFlight.delete(cacheKey);
        }
      })();

      inFlight.set(cacheKey, pending);
    }

    const product = await pending;

    if (!product) {
      return res.status(404).json({
        error: "Product not found",
      });
    }

    return res.json({
      source: "database",
      product,
    });

    // Redis missed or failed: read the primary source.
    // try {
    //   const product = await getProductFromDatabase();

    //   if (!product) {
    //     return res.status(404).json({
    //       error: "Product not found",
    //     });
    //   }

    //   // Best-effort cache population.
    //   try {
    //     await redis.set(cacheKey, JSON.stringify(product), {
    //       EX: 60,
    //     });
    //   } catch (error) {
    //     console.error("Could not populate Redis:", error.message);
    //   }

    //   return res.json({
    //     source: "database",
    //     product,
    //   });
    // } catch (error) {
    //   console.error("Database lookup failed:", error.message);

    //   return res.status(500).json({
    //     error: "Failed to fetch product",
    //   });
    // }
  });

  app.put("/products/:id", async (req, res) => {
    const { id } = req.params;
    const { price } = req.body;
    const cacheKey = `product:${id}`;

    if (!products[id]) {
      return res.status(404).json({
        error: "Product not found",
      });
    }

    if (!Number.isFinite(price) || price < 0) {
      return res.status(400).json({
        error: "Price must be a non-negative number",
      });
    }

    try {
      // 1. Update the simulated database
      products[id].price = price;

      console.log("UPDATED DATABASE:", products[id]);

      const deleted = await redis.del(cacheKey);
      console.log("CACHE KEY DELETED:", deleted);
      // 2. Invalidate the cached product
      await redis.del(cacheKey);

      // 3. Return the updated product
      return res.json({
        message: "Product updated successfully",
        product: products[id],
      });
    } catch (error) {
      console.error("Product update failed:", error.message);

      return res.status(500).json({
        error: "Failed to update product",
      });
    }
  });

  app.listen(3000, () => {
    console.log("API running on http://localhost:3000");
  });
}

startServer().catch((error) => {
  console.error("Failed to start server:", error);
  process.exit(1);
});
