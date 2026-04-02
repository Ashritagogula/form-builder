const express = require('express');
const router = express.Router();

let version = 1;

// simple smart generator
function generateSchema(prompt) {
  const schema = {
    type: "object",
    properties: {},
    required: []
  };

  const text = prompt.toLowerCase();

  if (text.includes("name")) {
    schema.properties.name = { type: "string", title: "Name" };
    schema.required.push("name");
  }

  if (text.includes("email")) {
    schema.properties.email = { type: "string", format: "email", title: "Email" };
    schema.required.push("email");
  }

  if (text.includes("password")) {
    schema.properties.password = { type: "string", title: "Password" };
    schema.required.push("password");
  }

  if (text.includes("phone")) {
    schema.properties.phone = { type: "string", title: "Phone Number" };
  }

  if (text.includes("age")) {
    schema.properties.age = { type: "number", title: "Age" };
  }

  return schema;
}

// conversation storage
const conversations = new Map();

router.post('/generate', (req, res) => {
  const { prompt, conversationId } = req.body;

  let convoId = conversationId || Date.now().toString();

  if (!conversations.has(convoId)) {
    conversations.set(convoId, {
      schema: {
        type: "object",
        properties: {},
        required: []
      }
    });
  }

  const convo = conversations.get(convoId);

  const newSchema = generateSchema(prompt);

  // merge schemas (important 🔥)
  Object.assign(convo.schema.properties, newSchema.properties);

  convo.schema.required = [
    ...new Set([...convo.schema.required, ...newSchema.required])
  ];

  res.status(200).json({
    formId: "form_" + Date.now(),
    version: version++,
    conversationId: convoId,
    schema: convo.schema
  });
});

module.exports = router;