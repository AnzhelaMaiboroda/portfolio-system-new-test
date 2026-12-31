import { collection, config, fields } from "@keystatic/core";

// Картинки кейсів. Теку з slug кейсу Keystatic додає сам.
const workImages = {
  directory: "public/images/work",
  publicPath: "/images/work/",
};

// Картинки англійського тексту окремо, щоб однакові назви файлів не перетиралися
const workImagesEn = {
  directory: "public/images/work-en",
  publicPath: "/images/work-en/",
};

const caseImage = (images: typeof workImages) => ({
  ...images,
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
});

// На опублікованому сайті кейси зберігаються комітами в GitHub. У розробці за замовчуванням
// файлами в проєкті, а NEXT_PUBLIC_KEYSTATIC_GITHUB=1 вмикає GitHub-режим і локально.
// Префікс NEXT_PUBLIC_ потрібен, щоб адмінка в браузері бачила той самий режим, що й сервер.
const useGitHub =
  process.env.NODE_ENV === "production" || process.env.NEXT_PUBLIC_KEYSTATIC_GITHUB === "1";

export default config({
  storage: useGitHub
    ? { kind: "github", repo: "AnzhelaMaiboroda/portfolio-system-new-test" }
    : { kind: "local" },
  locale: "en-US",
  collections: {
    work: collection({
      label: "Work",
      path: "content/work/*",
      // Кнопка превʼю в адмінці: показує кейс на сайті разом із чернетками
      previewUrl: "/api/preview?slug={slug}",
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
        ogImage: fields.image({
          label: "OG image",
          description:
            "Optional. The picture shown when the link is shared, 1200 × 630, JPG or PNG. If empty, the shared site picture is used.",
          ...workImages,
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
            labelEn: fields.text({
              label: "Link text (English)",
              description: "Shown on the English site. If empty, the text above is shown.",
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
        en: fields.object(
          {
            title: fields.text({ label: "Title (English)", validation: { length: { max: 60 } } }),
            summary: fields.text({
              label: "Short description (English)",
              multiline: true,
              validation: { length: { max: 160 } },
            }),
            coverAlt: fields.text({ label: "Cover description (English)" }),
            statusNote: fields.text({ label: "Status explanation (English)" }),
            directions: fields.array(fields.text({ label: "Direction", validation: { isRequired: true } }), {
              label: "Directions (English)",
              itemLabel: (props) => props.value,
            }),
            role: fields.text({ label: "Your role (English)" }),
            team: fields.text({ label: "Team (English)" }),
            body: fields.markdoc({
              label: "Case text (English)",
              options: { image: caseImage(workImagesEn) },
            }),
          },
          {
            label: "English version",
            description: "Shown on the English site. Anything left empty is shown in Ukrainian.",
          },
        ),
        body: fields.markdoc({
          label: "Case text",
          description:
            "Suggested order: Context and task (up to 400 characters), Research, Insights (with their source), Solution, Materials, Result (only what really happened). Mark expected effects as “not verified”.",
          options: { image: caseImage(workImages) },
        }),
      },
    }),
  },
});
