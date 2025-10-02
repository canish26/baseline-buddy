const { FEATURE_MAP } = require('../src/feature-mapper');

module.exports = {
  rules: {
    'no-non-baseline-feature': {
      meta: {
        type: 'suggestion',
        docs: {
          description: 'Flags usage of non-baseline features',
          recommended: false,
        },
        schema: [
          {
            type: 'object',
            properties: {
              allow: {
                type: 'array',
                items: { type: 'string' },
              },
            },
            additionalProperties: false,
          },
        ],
      },
      create(context) {
        const options = context.options[0] || {};
        const allowedFeatures = new Set(options.allow || []);

        return {
          Identifier(node) {
            const token = node.name;
            if (!allowedFeatures.has(token) && FEATURE_MAP[token]) {
              context.report({
                node,
                message: `Non-baseline feature "${token}" detected.`,
              });
            }
          },
        };
      },
    },
  },
};
