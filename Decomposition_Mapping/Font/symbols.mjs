import { gunzipSync } from 'node:zlib';

export default new Map(JSON.parse(gunzipSync(Buffer.from('H4sIAAAAAAAAE03PO05CYRiE4b28rbMKDAQSJUgJOaXRwsQ9GCtB5WahQKJ4OQcDAaJLcA+ndwNugXxmir973m6m2+X3+gpxSKbwDeLM7iHqdj/xbeI7xLl9j/jJHQNEwx4mHiGO7DHiwn5ANO1HRMt+QpzYU0TbniWeJ35DdOwi8QpRsdfJ4Q3i1N4iqvYOUbO/EMf2N+Ly33+rZ0S5cLxEDByLiLHjNWLiiH3l1PEeMXN8RMwdeUThiB/lp2OJOCDL9m57ptC7AQAA', 'base64'))));
