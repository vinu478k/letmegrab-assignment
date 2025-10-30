
// Accept either a Joi schema or an object like { body: Joi.object(...), params: Joi.object(...), query: Joi.object(...) }
module.exports = function (schema) {
  return (req, res, next) => {
    const options = {
      abortEarly: false,   // return all errors
      allowUnknown: false, // disallow unknown keys — change to true if needed
      stripUnknown: true   // remove unknown keys from the validated value
    };

    try {
      if (schema && (schema.body || schema.params || schema.query)) {
        // Validate each part separately if provided
        if (schema.params) {
          const { error, value } = schema.params.validate(req.params, options);
          if (error) {
            return res.status(400).json({ message: 'Invalid params', details: error.details.map(d => d.message) });
          }
          req.params = value;
        }
        if (schema.query) {
          const { error, value } = schema.query.validate(req.query, options);
          if (error) {
            return res.status(400).json({ message: 'Invalid query', details: error.details.map(d => d.message) });
          }
          req.query = value;
        }
        if (schema.body) {
          const { error, value } = schema.body.validate(req.body, options);
          if (error) {
            return res.status(400).json({ message: 'Invalid body', details: error.details.map(d => d.message) });
          }
          req.body = value;
        }
      } else if (schema) {
        // single schema -> validate body
        const { error, value } = schema.validate(req.body, options);
        if (error) {
          return res.status(400).json({ message: 'Invalid body', details: error.details.map(d => d.message) });
        }
        req.body = value;
      }
      return next();
    } catch (err) {
      // unexpected error inside validation
      return res.status(500).json({ message: 'Validation failed' });
    }
  };
};
