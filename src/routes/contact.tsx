import { createFileRoute } from "@tanstack/react-router";
import { seo } from "@/lib/seo";
import { InputField } from "@/components/input-field";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { useState } from "react";

export const Route = createFileRoute("/contact")({
  component: Page,
  head: () =>
    seo({
      title: "Contact",
      description: "Questions, suggestions or bug reports for ToolBox.",
      path: "/contact",
    }),
});

const EMAIL = "vinphoenixofficial@gmail.com";

function Page() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const subject = encodeURIComponent(`ToolBox feedback from ${name || "a visitor"}`);
  const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
  const mailto = `mailto:${EMAIL}?subject=${subject}&body=${body}`;

  return (
    <div className="mx-auto max-w-xl px-4 py-12 sm:py-16">
      <h1 className="font-display text-4xl font-medium tracking-tight">Contact ToolBox</h1>
      <p className="mt-4 text-muted-foreground">
        For questions, suggestions, bug reports or feedback, contact{" "}
        <a className="font-medium text-primary" href={`mailto:${EMAIL}`}>
          {EMAIL}
        </a>
        .
      </p>
      <form
        className="mt-8 flex flex-col gap-5 rounded-xl bg-card p-6 shadow-[var(--shadow-border)]"
        onSubmit={(e) => {
          e.preventDefault();
          window.location.href = mailto;
        }}
      >
        <InputField id="name" label="Name" value={name} onChange={setName} />
        <InputField id="email" label="Email" type="email" value={email} onChange={setEmail} />
        <div className="flex flex-col gap-2">
          <Label htmlFor="msg">Message</Label>
          <textarea
            id="msg"
            required
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            rows={6}
            className="w-full rounded-md border border-border bg-card px-3 py-3 text-base shadow-[var(--shadow-border)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          />
        </div>
        <Button type="submit" size="lg">
          Email ToolBox
        </Button>
        <p className="text-sm text-muted-foreground">
          This form opens your email app with a pre-filled message. A server-side email service is
          not configured, so nothing is sent through ToolBox itself.
        </p>
      </form>
    </div>
  );
}
