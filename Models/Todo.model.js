const todoSchema = new mongoose.Schema({
  externalId: Number,
  userId: Number,
  title: String,
  completed: Boolean,
  source: {
    type: String,
    default: "jsonplaceholder"
  }
}, { timestamps: true });

const Todo = mongoose.model("Todo", todoSchema);

