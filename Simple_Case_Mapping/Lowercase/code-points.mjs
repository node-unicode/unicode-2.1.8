import { brotliDecompressSync } from 'node:zlib';
import decodeMapping from '../../decode-mapping.mjs';

export default decodeMapping(brotliDecompressSync(Buffer.from('H5UJAAQqk2lZmYL1arRmqBK+fyP8//dO7zvv01i29OMGbRK0KaAxNtAUGJsT60S5xxqVFVhZuGxb6PoU9ThLY0D09hkl0b0uOxtsa3uGZAHqpmsBNaeGmrfdX96po4Y2Kw5B/tDZfIF2asp/aDNZmkVTfz7aDDKiUY4erM2J21TLuEQNU3mAsTT0dEZDDGSE+5zvr9RknHWm44ljKHWMTAvRyhJSgWv220m8IaeXk4qNciDImIdNokOmLGwhjxCGGhg3oOUBr2mMf5r0UAqkff+atEvDf5f7/knYYHHrJp8R6gMjB+w8y54+BousZcqVe4jHVtNpNY8x4nChfKQ2XGh5Wef810z2nzXdhZYfEO/RNTw2FMFnv331FGXoFV6+R6uPGg==', 'base64')).toString());
