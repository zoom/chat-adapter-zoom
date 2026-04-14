#!/usr/bin/env bash

npm_build() {
  echo "npm build ..."
  npm $1
  if [ $? -eq 0 ]; then
    echo "npm build success!"
  else
    echo "npm build fail!"
    exit 1
  fi
}

echo "BUILDVERSION: ${BUILDVERSION}"
WORKDIR=$(pwd)
OUTPUT=${WORKDIR}/output
mkdir -p $OUTPUT
echo "WORKDIR: $WORKDIR"
echo "OUTPUT: $OUTPUT"

## Build
echo "Building ..."
npm_build "install"
npm_build "run build"

## Prepare artifacts
echo "==== version.txt ===="
cat version.txt
STAGING=${WORKDIR}/dist
cp version.txt $STAGING/.

## Package
echo "Packaging ..."
pushd $STAGING
PACKAGENAME=chat-adapter-zoom
tar cvfz ${PACKAGENAME}-${BUILDVERSION}.tar.gz * >>/dev/null
mv *.tar.gz $OUTPUT/.
popd
