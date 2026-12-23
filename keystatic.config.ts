import { collection, config, fields } from "@keystatic/core";

// Картинки кейсів. Теку з slug кейсу Keystatic додає сам.
const workImages = {
  directory: "public/images/work",
  publicPath: "/images/work/",
};

export default config({
  // Локальний режим: кейси зберігаються файлами в проєкті
  storage: { kind: "local" },
  locale: "en-US",
  collections: {
    work: collection({
      label: "Work",
      path: "content/work/*",
      slugField: "slug",
      format: { contentField: "body" },
      // Текст кейсу по центру, решта полів збоку
      entryLayout: "content",
      columns: ["order", "draft"],
      schema: {
        title: fields.text({
          label: "Title",
          description: "The name of the project, as visitors will see it. Up to 60 characters.",
          validation: { isRequired: true, length: { max: 60 } },
        }),
        slug: fields.text({
          label: "Slug (page address)",
          description:
            "The last part of the page address, for example coworking-booking. Small Latin letters, digits and hyphens only. Changing it later changes the address of the page.",
          validation: {
            isRequired: true,
            pattern: {
              regex: /^[a-z0-9-]+$/,
              message: "Use only small Latin letters (a-z), digits (0-9) and hyphens (-).",
            },
          },
        }),
        order: fields.integer({
          label: "Order",
          description: "Position in the list of works: 1 is shown first.",
          validation: { isRequired: true },
        }),
        draft: fields.checkbox({
          label: "Draft",
          description: "Tick while the case is not ready to be shown on the site.",
          defaultValue: false,
        }),
        summary: fields.text({
          label: "Short description",
          description: "One or two sentences for the card and link preview. Up to 160 characters.",
          multiline: true,
          validation: { isRequired: true, length: { max: 160 } },
        }),
        cover: fields.image({
          label: "Cover image",
          description: "The main picture of the case, in 16:9 proportions (for example 1600 × 900).",
          validation: { isRequired: true },
          ...workImages,
        }),
        coverAlt: fields.text({
          label: "Cover description (alt text)",
          description: "Say what is in the cover picture, for people who cannot see it.",
          validation: { isRequired: true },
        }),
        projectType: fields.select({
          label: "Project type",
          description: "Where this work was made.",
          options: [
            { label: "Diploma project", value: "diploma" },
            { label: "Course project", value: "course" },
            { label: "University project", value: "university" },
          ],
          defaultValue: "course",
        }),
        status: fields.object(
          {
            stage: fields.select({
              label: "Stage",
              options: [
                { label: "Defended", value: "defended" },
                { label: "Concept", value: "concept" },
                { label: "Being reformatted", value: "reformatting" },
              ],
              defaultValue: "concept",
            }),
            note: fields.text({
              label: "Status explanation",
              description: "A short factual note, for example: defended, not tested with users.",
              validation: { isRequired: true },
            }),
          },
          { label: "Status" },
        ),
        directions: fields.array(
          fields.text({ label: "Direction", validation: { isRequired: true } }),
          {
            label: "Directions",
            description: "Areas of work, one per item: UX/UI, Web, Architecture and so on.",
            itemLabel: (props) => props.value,
            validation: { length: { min: 1 } },
          },
        ),
        role: fields.text({
          label: "Your role",
          description: "What you did on this project. Facts only.",
          validation: { isRequired: true },
        }),
        year: fields.text({
          label: "Year",
          description: "When the work was done, for example 2025 or 2023–2025.",
          validation: { isRequired: true },
        }),
        team: fields.text({
          label: "Team",
          description: "Who worked on it, for example: solo project. Facts only.",
          validation: { isRequired: true },
        }),
        tools: fields.array(fields.text({ label: "Tool", validation: { isRequired: true } }), {
          label: "Tools",
          description: "Optional. Programs you used, for example Figma.",
          itemLabel: (props) => props.value,
        }),
        links: fields.array(
          fields.object({
            label: fields.text({
              label: "Link text",
              description: "For example: Figma prototype, Presentation.",
              validation: { isRequired: true },
            }),
            url: fields.url({
              label: "Address",
              description: "The full address, starting with https://",
              validation: { isRequired: true },
            }),
          }),
          {
            label: "Links",
            description: "Optional. Prototype, presentation and other pages about this work.",
            itemLabel: (props) => props.fields.label.value,
          },
        ),
        body: fields.markdoc({
          label: "Case text",
          description:
            "Suggested order: Context and task (up to 400 characters), Research, Insights (with their source), Solution, Materials, Result (only what really happened). Mark expected effects as “not verified”.",
          options: {
            image: {
              ...workImages,
              schema: {
                alt: fields.text({
                  label: "Alt text",
                  description: "Say what is in the picture, for people who cannot see it.",
                  validation: { isRequired: true },
                }),
                title: fields.text({
                  label: "Caption",
                  description: "Shown under the picture.",
                }),
              },
            },
          },
        }),
      },
    }),
  },
});
