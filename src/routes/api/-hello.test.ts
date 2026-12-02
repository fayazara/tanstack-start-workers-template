import { describe, expect, it } from "vitest"
import { Route } from "./hello"

// Handlers are plain functions that take a Web Request and return a Response,
// so they can be called directly in tests without a server.
const { GET, POST } = Route.options.server!.handlers as Record<
  "GET" | "POST",
  (ctx: { request: Request }) => Response | Promise<Response>
>

const url = "http://localhost/api/hello"

describe("GET /api/hello", () => {
  it("greets the name from the query string", async () => {
    const res = await GET({ request: new Request(`${url}?name=you`) })
    expect(res.status).toBe(200)
    expect(await res.json()).toEqual({ message: "Hello, you!" })
  })
})

describe("POST /api/hello", () => {
  const post = (body: string) =>
    POST({
      request: new Request(url, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body,
      }),
    })

  it("returns 201 for a valid body", async () => {
    const res = await post(JSON.stringify({ name: "you" }))
    expect(res.status).toBe(201)
    expect(await res.json()).toEqual({ message: "Hello, you!" })
  })

  it("returns 400 with issues when validation fails", async () => {
    const res = await post(JSON.stringify({ name: "" }))
    expect(res.status).toBe(400)
    expect(await res.json()).toMatchObject({ error: "Validation failed" })
  })

  it("returns 400 for invalid JSON", async () => {
    const res = await post("not json")
    expect(res.status).toBe(400)
  })
})
