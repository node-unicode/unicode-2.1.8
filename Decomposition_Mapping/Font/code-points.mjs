import { gunzipSync } from 'node:zlib';

export default new Map(JSON.parse(gunzipSync(Buffer.from('H4sIAAAAAAAAE02PyQ0EMQgEE+IBNuaIpeX801jhwTvzq5JoGoDQxQTzvak4CMKzJQk+Hjb+sHx4VEBbJmHkalGC9yZbHzaCW7NXOlqqrtknIbhZCSHNixBd7fZhfzmUkJ2NeDkHwbo45/tzrjqiC9IIls1O8Buu457AYiaInIDpqApZbFeTIBrRmjWreYdTjo6r42henWcVX9Wj/2zdueSftaN61Qk6994/0nEPFtMBAAA=', 'base64'))));
