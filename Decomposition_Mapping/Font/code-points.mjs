import { brotliDecompressSync } from 'node:zlib';
import decodeMapping from '../../decode-mapping.mjs';

export default decodeMapping(brotliDecompressSync(Buffer.from('H8IAIBSh0gfnxXqwjroTHP96+Led9j61m3RD6mL9YFMLMa4WlQ4UKBrfiGMQkdqDiBAIIqoYYhK1/tlVRI0cqonBDb8DRG30NlrOVqyFA5uGe8BWr0e2uQlk51tC+T37cQz51pR9jSU=', 'base64')).toString());
