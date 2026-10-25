import { brotliDecompressSync } from 'node:zlib';
import decodeMapping from '../../decode-mapping.mjs';

export default decodeMapping(brotliDecompressSync(Buffer.from('HxkJIEQhO8e50JjLp6AOJXz+753e9+d9vxKLaAvkJbIWyATqBLrX8S2+2HMuwOxhQ7fpRCHyEkuLiEj5QNgFPWuo7T+9RIXwE4z3npuCQcGvUAivUtwgrsPSLEqo7TZgWqWooNBShtYBIlLQuZ1B+O1B4uvNWu/c5JI4BSrXkmNCost+heMCtxU6ymMNBXHlfSD/BVGB5JdoXIwdT/CX0ICrkqxyjAW74BxypVkHLQcxQ35L3HKb++peM3eI/XfduizsghQtwe9ZUjhX0xWxFkbvP1cCKiHQmNLwpwktuD3t7/KP4jDieg0uhlc3QsQGWkTHB2ceFHefwqgo7nJh2fdoPh7uUHIf4AlWyy60cMDW1F2hM8DflSvorETfPbISGht07mns6T/7Z+Vh/9R3SK47n78T', 'base64')).toString());
