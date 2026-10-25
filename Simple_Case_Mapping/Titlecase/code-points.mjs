import { brotliDecompressSync } from 'node:zlib';
import decodeMapping from '../../decode-mapping.mjs';

export default decodeMapping(brotliDecompressSync(Buffer.from('HxAJAERBOc934JlmGahihM//vdP7/rzv//KOT+EtkLfBxwSZQJ082ut4YJRzAWYPGzavLtpMr6KMmVE+EHZBzxpqG+yuqkL4Ccb4z03BoBBVKCRXJR4Q12FpGiXU7hswrVxUUBjL8zVArdKbqRWT8FvB1FkOVjv/kEvgFGi5lhwTEl32KxwXuK3QUR5rKIgr7wP5L4gKJL9EIzx6icBVaZUzLNgFD5DlqoOWhZgmvyVuect9daeVO8T+u25dBnZBSpfg92zJP6jpilgLo7dfKwGVBGhDafzThBbcnvp3+ediMOJ+DS6KVzdCygZaRCcC9x5kzx7DqC6eeWXb96gRHp5Q8hzgDVbLHLVwwvHYiNCxFp2V6LtHVkJjg849hT3NZ/+sPOyf8g6JdefzcQI=', 'base64')).toString());
