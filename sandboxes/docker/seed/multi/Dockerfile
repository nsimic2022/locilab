# Multi-stage example: the first stage "builds", the final stage only copies the result.
FROM alpine:3.20 AS build
RUN apk add --no-cache gcc musl-dev
COPY hello.c /src/hello.c
RUN mkdir -p /out && gcc -static -O2 -o /out/hello /src/hello.c

FROM scratch
COPY --from=build /out/hello /hello
ENTRYPOINT ["/hello"]
