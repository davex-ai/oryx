import mongoose, { Schema, models, model } from "mongoose";

const LinkSchema = new Schema(
  {
    id: { type: String, required: true },
    platform: { type: String, required: true },
    url: { type: String, required: true },
    label: { type: String },
    order: { type: Number, required: true, default: 0 },
    clickCount: { type: Number, default: 0 },
  },
  { _id: false }
);

const CollageImageSchema = new Schema(
  {
    id: { type: String, required: true },
    url: { type: String, required: true },
    order: { type: Number, required: true, default: 0 },
  },
  { _id: false }
);

const ButtonStyleSchema = new Schema(
  {
    mode: { type: String, enum: ["theme", "custom"], default: "theme" },
    backgroundColor: { type: String, default: "#000000" },
    textColor: { type: String, default: "#ffffff" },
    opacity: { type: Number, default: 1, min: 0, max: 1 },
    borderRadius: { type: Number, default: 12 },
    shape: { type: String, enum: ["rectangle", "pill", "rounded", "square"], default: "rectangle" },
    glass: { type: Boolean, default: false },
  },
  { _id: false }
);

const ProfileSchema = new Schema(
  {
    userId: { type: String, required: true, unique: true, index: true },
    username: { type: String, required: true, unique: true, index: true },
    displayName: { type: String, default: "" },
    bio: { type: String, default: "", maxlength: 160 },

    pfpUrl: { type: String, default: "" },
    pfpShape: {
      type: String,
      enum: ["circle", "square", "rounded-square", "diamond", "hexagon"],
      default: "circle",
    },
    pfpFrame: {
      mode: { type: String, enum: ["theme", "custom"], default: "theme" },
      color: { type: String, default: "#39ff14" },
      thickness: { type: Number, default: 6, min: 0, max: 20 },
      glow: { type: Boolean, default: true },
    },

    themeId: { type: String, default: "blackout" },

    background: {
      mode: { type: String, enum: ["theme", "wallpaper", "custom", "live"], default: "theme" },
      wallpaperId: { type: String, default: null },
      customUrl: { type: String, default: null },
      liveVideoUrl: { type: String, default: null },
      unsplashPhotoId: { type: String, default: null },
      unsplashPhotographerName: { type: String, default: null },
      unsplashPhotographerUrl: { type: String, default: null },
    },

    stintId: { type: String, default: null },
    loadAnimationId: { type: String, default: "fade" },

    buttonStyle: { type: ButtonStyleSchema, default: () => ({}) },

    links: { type: [LinkSchema], default: [] },

    flagshipVideoUrl: { type: String, default: "" },

    loadMusicUrl: { type: String, default: "" },
    loadMusicVolume: { type: Number, default: 0.5, min: 0, max: 1 },

    collage: {
      layout: {
        type: String,
        enum: ["grid", "masonry", "stack", "filmstrip"],
        default: "grid",
      },
      images: { type: [CollageImageSchema], default: [] },
    },

    pageViewCount: { type: Number, default: 0 },

    layout: {
      mode: { type: String, enum: ["default", "custom"], default: "default" },
      positions: {
        type: Map,
        of: new Schema(
          {
            x: { type: Number, default: 0 },
            y: { type: Number, default: 0 },
          },
          { _id: false }
        ),
        default: {},
      },
    },

    isFounderChaosMode: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export type ProfileDoc = mongoose.InferSchemaType<typeof ProfileSchema>;

export default models.Profile || model("Profile", ProfileSchema);
