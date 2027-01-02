import{D as e}from"./scene-hAbpFOcC.js";import{n,t}from"./imageProcessingFunctions-N2_u-e6N.js";import{t as r}from"./helperFunctions-BPCcj5eC.js";var i=`imageProcessingPixelShader`,a=`varying vec2 vUV;uniform sampler2D textureSampler;
#include<imageProcessingDeclaration>
#include<helperFunctions>
#include<imageProcessingFunctions>
#define CUSTOM_FRAGMENT_DEFINITIONS
void main(void)
{vec4 result=texture2D(textureSampler,vUV);result.rgb=max(result.rgb,vec3(0.));
#ifdef IMAGEPROCESSING
#ifndef FROMLINEARSPACE
result.rgb=toLinearSpace(result.rgb);
#endif
result=applyImageProcessing(result);
#else
#ifdef FROMLINEARSPACE
result=applyImageProcessing(result);
#endif
#endif
gl_FragColor=result;}`;e.ShadersStore[i]||(e.ShadersStore[i]=a);var o=[n,r,t];for(let n of o)e.IncludesShadersStore[n.name]||(e.IncludesShadersStore[n.name]=n.shader);var s={name:i,shader:a};export{s as imageProcessingPixelShader};