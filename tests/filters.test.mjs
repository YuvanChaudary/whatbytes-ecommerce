import assert from "node:assert/strict";
import { execSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";

const workspaceDir = process.cwd();
const tempOutDir = path.join(os.tmpdir(), "whatbytes-ecommerce-test-build");
const tempTsConfig = path.join(os.tmpdir(), "whatbytes-tsconfig.test.json");

fs.rmSync(tempOutDir, { recursive: true, force: true });
fs.writeFileSync(
  tempTsConfig,
  JSON.stringify(
    {
      compilerOptions: {
        target: "ES2020",
        module: "commonjs",
        moduleResolution: "node",
        esModuleInterop: true,
        skipLibCheck: true,
        strict: true,
        outDir: tempOutDir,
        rootDir: path.join(workspaceDir, "src"),
        baseUrl: workspaceDir,
        paths: {
          "@/*": ["src/*"],
        },
      },
      files: [
        path.join(workspaceDir, "src/types/product.ts"),
        path.join(workspaceDir, "src/data/products.ts"),
        path.join(workspaceDir, "src/utils/filters.ts"),
      ],
    },
    null,
    2
  )
);

const tscBin = path.join(workspaceDir, "node_modules/.bin/tsc.cmd");
execSync(`"${tscBin}" -p "${tempTsConfig}"`, {
  cwd: workspaceDir,
  stdio: "pipe",
});

for (const file of ["data/products.js", "utils/filters.js"]) {
  const fullPath = path.join(tempOutDir, file);
  let code = fs.readFileSync(fullPath, "utf8");
  code = code.replace(/"@\/([^"]+)"/g, '"../$1"');
  fs.writeFileSync(fullPath, code, "utf8");
}

const { products, getProductById, MAX_PRICE_SLIDER } = await import(
  `file:///${path.join(tempOutDir, "data/products.js").replace(/\\/g, "/")}`
);
const {
  filterByCategoryAndBrand,
  filterByPriceRange,
  filterBySearch,
  filterProducts,
  normalizeBrandParam,
  normalizeCategoryParam,
  parsePriceParam,
} = await import(
  `file:///${path.join(tempOutDir, "utils/filters.js").replace(/\\/g, "/")}`
);

test("catalog integrity and product asset files", () => {
  assert.equal(products.length, 11);
  const ids = new Set();
  for (const product of products) {
    assert.ok(!ids.has(product.id), `Duplicate ID: ${product.id}`);
    ids.add(product.id);
    assert.ok(product.price > 0);
    assert.ok(product.reviews.length > 0);
    assert.ok(
      fs.existsSync(path.join(workspaceDir, "public", product.image)),
      `Missing asset: ${product.image}`
    );
  }
  assert.equal(getProductById("smartphone")?.price, 699);
  assert.equal(getProductById("nonexistent-id"), undefined);
});

test("category and brand filtering", () => {
  assert.equal(filterByCategoryAndBrand(products, "All", "All").length, 11);
  assert.equal(filterByCategoryAndBrand(products, "Electronics", "All").length, 4);
  assert.equal(filterByCategoryAndBrand(products, "Clothing", "All").length, 4);
  assert.equal(filterByCategoryAndBrand(products, "Home", "All").length, 3);
  assert.equal(filterByCategoryAndBrand(products, "All", "Sony").length, 2);
  assert.equal(filterByCategoryAndBrand(products, "Electronics", "Apple").length, 2);
});

test("price range filtering", () => {
  const under100 = filterByPriceRange(products, 0, 100);
  assert.deepEqual(
    under100.map((p) => p.id).sort(),
    ["minimalist-desk-lamp", "running-shoes", "t-shirt"]
  );
  assert.equal(filterByPriceRange(products, 0, 10).length, 0);
});

test("search filtering and combined criteria", () => {
  assert.equal(filterBySearch(products, "digital camera").length, 1);
  assert.equal(filterBySearch(products, "DIGITAL CAMERA")[0].id, "digital-camera");
  assert.equal(filterBySearch(products, "nonexistent-xyz").length, 0);

  const combined = filterProducts(products, {
    category: "Electronics",
    brand: "All",
    minPrice: 0,
    maxPrice: 500,
    searchQuery: "watch",
  });
  assert.equal(combined.length, 1);
  assert.equal(combined[0].id, "smartwatch");
});

test("URL parameter normalization and parsing", () => {
  assert.equal(normalizeCategoryParam("electronics"), "Electronics");
  assert.equal(normalizeCategoryParam("unknown"), "All");
  assert.equal(normalizeBrandParam("apple"), "Apple");
  assert.equal(normalizeBrandParam("unknown"), "All");
  assert.deepEqual(parsePriceParam("0-1000"), { minPrice: 0, maxPrice: 1000 });
  assert.deepEqual(parsePriceParam("100-500"), { minPrice: 100, maxPrice: 500 });
  assert.deepEqual(parsePriceParam("invalid"), {
    minPrice: 0,
    maxPrice: MAX_PRICE_SLIDER,
  });
  assert.deepEqual(parsePriceParam("-"), {
    minPrice: 0,
    maxPrice: MAX_PRICE_SLIDER,
  });
  assert.deepEqual(parsePriceParam("100-"), {
    minPrice: 0,
    maxPrice: MAX_PRICE_SLIDER,
  });
  assert.deepEqual(parsePriceParam("-500"), {
    minPrice: 0,
    maxPrice: MAX_PRICE_SLIDER,
  });
});
