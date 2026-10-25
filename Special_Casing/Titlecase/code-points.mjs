import { brotliDecompressSync } from 'node:zlib';
import decodeMapping from '../../decode-mapping.mjs';

export default decodeMapping(brotliDecompressSync(Buffer.from('H7YBAIyUqONb9q3pH68p9QgLmlLLis8kv+IQLVae6V4o+FksxHEL9f2BOv4LlrBWL1BZC3kjG/dVwosM6Yqq8pgAlcciULUuMrZl9mHqKlUM6rIPxI4QZF65fzeRuOSs4GeNnv5uTGH9IDQ51COOvxdOK4/hBd+Zn178dGg4FXapzPNLqt3fI356fmGD9BHyi19OESby8zc0ZdwfKXnKcz+tyQ/CdSHOmsLGPyXpxhx4y7tTCM+Ouz2fHm7uszYec+EIQhCDGFHV/Z5QL1lYGhKpjvjz6gAIjORiEajTCCbQSJWFOwI36cB96/FYjwZ6jIGpAwt/YqkVphcVa7WfCA==', 'base64')).toString());
