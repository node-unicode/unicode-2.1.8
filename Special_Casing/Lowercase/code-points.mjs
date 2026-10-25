import { brotliDecompressSync } from 'node:zlib';
import decodeMapping from '../../decode-mapping.mjs';

export default decodeMapping(brotliDecompressSync(Buffer.from('H/sAAESBdcV0zXE7JTHRD+rk5t/iQCmB5gGFSWGgAWFWnsMDh1u0trALhDiEOkEV+7vm7lF0PHjNySfyiAnEsyT+m7Oz7UGYcAuIcSRuwZZs/WsSOtETy50ICPedISJ0BDvKCjunSQ==', 'base64')).toString());
