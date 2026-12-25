// The words on the Comms screen and in its footer. The disclaimer is the only
// place the game and its studios are named.

type ProseRun = { readonly text: string } | { readonly em: string };

type Contact = {
  readonly invitation: readonly ProseRun[];
  readonly colophon: {
    readonly originalWork: string;
    readonly builtWith: string;
  };
};

export const contact = {
  invitation: [
    {
      text:
        "I graduate in June 2027 and I'm looking for a new grad software role. The fastest way to reach me is ",
    },
    { em: "email" },
    { text: ". I read and reply to every message." },
  ],
  colophon: {
    originalWork:
      "Inspired by the menus in Black Ops 2. Not affiliated with Activision or Treyarch. All the art is original.",
    builtWith: "Built with Next.js, React, and Tailwind CSS. Copyright 2026.",
  },
} satisfies Contact;
