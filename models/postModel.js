import { Schema, model, models } from "mongoose";

const postSchema = new Schema({
    title: String,
    description: String,
    image: String,
    created_at: String
},{toJSON: { virtuals: true }});

postSchema.virtual("short_description").get(function () {
    return this.description.substring(0, 100) + "...";
});

postSchema.virtual("created_at_formatted").get(function () {
    return formatDate(this.created_at);
});

function formatDate(date) {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(date).toLocaleDateString('en-US', options);
}

const PostModel = models.Post || model("Post", postSchema);

export default PostModel;