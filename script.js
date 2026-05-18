(function(){
    var script = {
 "start": "this.init()",
 "horizontalAlign": "left",
 "scrollBarOpacity": 0.5,
 "height": "100%",
 "id": "rootPlayer",
 "children": [
  "this.MainViewer",
  "this.Container_2C8AD214_33D5_1E8F_419B_3848F8412B84",
  "this.Container_2C2133EB_33F6_FD99_419B_00D75CD83657",
  "this.Container_2C8B371A_33FD_26BB_41C0_8A60605ECE48",
  "this.Container_2DCF09C0_33F5_2D87_41A5_4428FE9FED25",
  "this.Container_12312C9E_33CF_6BBB_41C0_519E8AEA4317"
 ],
 "scrollBarVisible": "rollOver",
 "overflow": "visible",
 "width": "100%",
 "scrollBarMargin": 2,
 "borderRadius": 0,
 "propagateClick": false,
 "minHeight": 20,
 "scrollBarWidth": 10,
 "desktopMipmappingEnabled": false,
 "mobileMipmappingEnabled": false,
 "paddingRight": 0,
 "vrPolyfillScale": 0.5,
 "verticalAlign": "top",
 "minWidth": 20,
 "layout": "absolute",
 "definitions": [{
 "initialPosition": {
  "yaw": 0,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "easing": "cubic_in",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "linear",
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "cubic_out",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   }
  ],
  "class": "PanoramaCameraSequence"
 },
 "id": "panorama_3E111196_31D7_3D88_41BD_D0B89D1173DE_camera",
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10
},
{
 "thumbnailUrl": "media/video_1E8ED882_33CD_6B8B_41A9_EF9775625568_t.jpg",
 "scaleMode": "fit_inside",
 "class": "Video",
 "width": 1920,
 "label": "KONKA \u09ab\u09cd\u09b0\u09bf\u099c\u09c7\u09b0 \u0997\u09be\u09b0\u09cd\u09a1\u09c7\u09a8 \u09ab\u09cd\u09b0\u09c7\u09b6 \u099f\u09c7\u0995\u09a8\u09cb\u09b2\u099c\u09bf, \u09e7\u09ea \u09a6\u09bf\u09a8\u09c7\u09b0 \u09ac\u09c7\u09b6\u09bf \u09b8\u09ae\u09af\u09bc \u0996\u09be\u09ac\u09be\u09b0 \u09b0\u09be\u0996\u09c7 \u09ab\u09cd\u09b0\u09c7\u09b6_1080p",
 "loop": false,
 "id": "video_1E8ED882_33CD_6B8B_41A9_EF9775625568",
 "height": 1080,
 "video": {
  "width": 1920,
  "mp4Url": "media/video_1E8ED882_33CD_6B8B_41A9_EF9775625568.mp4",
  "class": "VideoResource",
  "height": 1080
 }
},
{
 "frames": [
  {
   "front": {
    "levels": [
     {
      "url": "media/panorama_3BF30BB4_31B5_2D8F_41B4_93828EDD7847_0/f/0/{row}_{column}.jpg",
      "colCount": 3,
      "height": 1536,
      "width": 1536,
      "tags": "ondemand",
      "rowCount": 3,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3BF30BB4_31B5_2D8F_41B4_93828EDD7847_0/f/1/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3BF30BB4_31B5_2D8F_41B4_93828EDD7847_0/f/2/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "top": {
    "levels": [
     {
      "url": "media/panorama_3BF30BB4_31B5_2D8F_41B4_93828EDD7847_0/u/0/{row}_{column}.jpg",
      "colCount": 3,
      "height": 1536,
      "width": 1536,
      "tags": "ondemand",
      "rowCount": 3,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3BF30BB4_31B5_2D8F_41B4_93828EDD7847_0/u/1/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3BF30BB4_31B5_2D8F_41B4_93828EDD7847_0/u/2/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "right": {
    "levels": [
     {
      "url": "media/panorama_3BF30BB4_31B5_2D8F_41B4_93828EDD7847_0/r/0/{row}_{column}.jpg",
      "colCount": 3,
      "height": 1536,
      "width": 1536,
      "tags": "ondemand",
      "rowCount": 3,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3BF30BB4_31B5_2D8F_41B4_93828EDD7847_0/r/1/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3BF30BB4_31B5_2D8F_41B4_93828EDD7847_0/r/2/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "back": {
    "levels": [
     {
      "url": "media/panorama_3BF30BB4_31B5_2D8F_41B4_93828EDD7847_0/b/0/{row}_{column}.jpg",
      "colCount": 3,
      "height": 1536,
      "width": 1536,
      "tags": "ondemand",
      "rowCount": 3,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3BF30BB4_31B5_2D8F_41B4_93828EDD7847_0/b/1/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3BF30BB4_31B5_2D8F_41B4_93828EDD7847_0/b/2/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "thumbnailUrl": "media/panorama_3BF30BB4_31B5_2D8F_41B4_93828EDD7847_t.jpg",
   "bottom": {
    "levels": [
     {
      "url": "media/panorama_3BF30BB4_31B5_2D8F_41B4_93828EDD7847_0/d/0/{row}_{column}.jpg",
      "colCount": 3,
      "height": 1536,
      "width": 1536,
      "tags": "ondemand",
      "rowCount": 3,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3BF30BB4_31B5_2D8F_41B4_93828EDD7847_0/d/1/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3BF30BB4_31B5_2D8F_41B4_93828EDD7847_0/d/2/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "left": {
    "levels": [
     {
      "url": "media/panorama_3BF30BB4_31B5_2D8F_41B4_93828EDD7847_0/l/0/{row}_{column}.jpg",
      "colCount": 3,
      "height": 1536,
      "width": 1536,
      "tags": "ondemand",
      "rowCount": 3,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3BF30BB4_31B5_2D8F_41B4_93828EDD7847_0/l/1/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3BF30BB4_31B5_2D8F_41B4_93828EDD7847_0/l/2/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "class": "CubicPanoramaFrame"
  }
 ],
 "label": "8",
 "hfovMin": "150%",
 "id": "panorama_3BF30BB4_31B5_2D8F_41B4_93828EDD7847",
 "class": "Panorama",
 "overlays": [
  "this.overlay_22E46894_31B3_6B8F_41C4_85588AB3B8CE",
  "this.overlay_22B471FC_31BD_3D7F_41BE_F1832EA86644",
  "this.overlay_176578D7_33DD_2B89_41C8_2F3ABC6AEAC2",
  "this.overlay_14F14217_33DD_1E89_41C9_69FE674A4A58",
  "this.overlay_07FC64FA_3273_10A8_41A8_B26EC8F92879",
  "this.overlay_07FDACD3_3273_70F8_41B9_7AB48C0B6B77",
  "this.overlay_04FD355D_3275_71E8_41C2_6409E96DCD08"
 ],
 "partial": false,
 "adjacentPanoramas": [
  {
   "backwardYaw": -173.25,
   "yaw": 2.61,
   "distance": 1,
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_3BFCD072_31B5_3A88_41A4_A904D5741A74"
  },
  {
   "backwardYaw": 45.44,
   "yaw": -145.49,
   "distance": 1,
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_3BFC76D6_31B5_278B_41B8_0A5DB9710072"
  }
 ],
 "hfov": 360,
 "pitch": 0,
 "vfov": 180,
 "thumbnailUrl": "media/panorama_3BF30BB4_31B5_2D8F_41B4_93828EDD7847_t.jpg",
 "hfovMax": 130
},
{
 "thumbnailUrl": "media/video_1E7538E8_3253_10A8_41AC_7DF9F64E3A20_t.jpg",
 "scaleMode": "fit_inside",
 "class": "Video",
 "width": 1280,
 "label": "Konka video 01",
 "loop": false,
 "id": "video_1E7538E8_3253_10A8_41AC_7DF9F64E3A20",
 "height": 720,
 "video": {
  "width": 1280,
  "mp4Url": "media/video_1E7538E8_3253_10A8_41AC_7DF9F64E3A20.mp4",
  "class": "VideoResource",
  "height": 720
 }
},
{
 "initialPosition": {
  "yaw": 6.13,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "easing": "cubic_in",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "linear",
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "cubic_out",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   }
  ],
  "class": "PanoramaCameraSequence"
 },
 "id": "camera_77213684_3253_1358_41B7_1C62C43D2E9A",
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10
},
{
 "initialPosition": {
  "yaw": -177.39,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "easing": "cubic_in",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "linear",
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "cubic_out",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   }
  ],
  "class": "PanoramaCameraSequence"
 },
 "id": "camera_777E06DD_3253_10E8_41C5_04A29133A6D8",
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10
},
{
 "initialPosition": {
  "yaw": -179.11,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "easing": "cubic_in",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "linear",
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "cubic_out",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   }
  ],
  "class": "PanoramaCameraSequence"
 },
 "id": "camera_770A36A1_3253_1358_41C7_5402290C8F99",
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10
},
{
 "frames": [
  {
   "front": {
    "levels": [
     {
      "url": "media/panorama_3E111196_31D7_3D88_41BD_D0B89D1173DE_0/f/0/{row}_{column}.jpg",
      "colCount": 3,
      "height": 1536,
      "width": 1536,
      "tags": "ondemand",
      "rowCount": 3,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3E111196_31D7_3D88_41BD_D0B89D1173DE_0/f/1/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3E111196_31D7_3D88_41BD_D0B89D1173DE_0/f/2/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "top": {
    "levels": [
     {
      "url": "media/panorama_3E111196_31D7_3D88_41BD_D0B89D1173DE_0/u/0/{row}_{column}.jpg",
      "colCount": 3,
      "height": 1536,
      "width": 1536,
      "tags": "ondemand",
      "rowCount": 3,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3E111196_31D7_3D88_41BD_D0B89D1173DE_0/u/1/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3E111196_31D7_3D88_41BD_D0B89D1173DE_0/u/2/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "right": {
    "levels": [
     {
      "url": "media/panorama_3E111196_31D7_3D88_41BD_D0B89D1173DE_0/r/0/{row}_{column}.jpg",
      "colCount": 3,
      "height": 1536,
      "width": 1536,
      "tags": "ondemand",
      "rowCount": 3,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3E111196_31D7_3D88_41BD_D0B89D1173DE_0/r/1/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3E111196_31D7_3D88_41BD_D0B89D1173DE_0/r/2/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "back": {
    "levels": [
     {
      "url": "media/panorama_3E111196_31D7_3D88_41BD_D0B89D1173DE_0/b/0/{row}_{column}.jpg",
      "colCount": 3,
      "height": 1536,
      "width": 1536,
      "tags": "ondemand",
      "rowCount": 3,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3E111196_31D7_3D88_41BD_D0B89D1173DE_0/b/1/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3E111196_31D7_3D88_41BD_D0B89D1173DE_0/b/2/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "thumbnailUrl": "media/panorama_3E111196_31D7_3D88_41BD_D0B89D1173DE_t.jpg",
   "bottom": {
    "levels": [
     {
      "url": "media/panorama_3E111196_31D7_3D88_41BD_D0B89D1173DE_0/d/0/{row}_{column}.jpg",
      "colCount": 3,
      "height": 1536,
      "width": 1536,
      "tags": "ondemand",
      "rowCount": 3,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3E111196_31D7_3D88_41BD_D0B89D1173DE_0/d/1/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3E111196_31D7_3D88_41BD_D0B89D1173DE_0/d/2/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "left": {
    "levels": [
     {
      "url": "media/panorama_3E111196_31D7_3D88_41BD_D0B89D1173DE_0/l/0/{row}_{column}.jpg",
      "colCount": 3,
      "height": 1536,
      "width": 1536,
      "tags": "ondemand",
      "rowCount": 3,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3E111196_31D7_3D88_41BD_D0B89D1173DE_0/l/1/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3E111196_31D7_3D88_41BD_D0B89D1173DE_0/l/2/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "class": "CubicPanoramaFrame"
  }
 ],
 "label": "1",
 "hfovMin": "150%",
 "id": "panorama_3E111196_31D7_3D88_41BD_D0B89D1173DE",
 "class": "Panorama",
 "overlays": [
  "this.overlay_21314D4D_31CD_2A99_41C8_D8D0C48A49B3",
  "this.overlay_0CDDA097_325D_0F78_4190_DB8864AE4211",
  "this.overlay_0E2DCFD0_325D_F0F8_41C0_A2E1781A2779"
 ],
 "partial": false,
 "adjacentPanoramas": [
  {
   "backwardYaw": -174.16,
   "yaw": -1.5,
   "distance": 1,
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_3BF41E2B_31B5_6699_41B2_3977352C0B36"
  }
 ],
 "hfov": 360,
 "pitch": 0,
 "vfov": 180,
 "thumbnailUrl": "media/panorama_3E111196_31D7_3D88_41BD_D0B89D1173DE_t.jpg",
 "hfovMax": 130
},
{
 "initialPosition": {
  "yaw": 14.17,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "easing": "cubic_in",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "linear",
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "cubic_out",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   }
  ],
  "class": "PanoramaCameraSequence"
 },
 "id": "camera_7700C6B0_3253_10B8_41B5_648FFA4EE60E",
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10
},
{
 "initialPosition": {
  "yaw": 0,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "easing": "cubic_in",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "linear",
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "cubic_out",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   }
  ],
  "class": "PanoramaCameraSequence"
 },
 "id": "panorama_3BFCBA35_31B5_2E89_41BD_C682E2F42059_camera",
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10
},
{
 "frames": [
  {
   "front": {
    "levels": [
     {
      "url": "media/panorama_3BFCEEE9_31B5_2798_4130_2F382382AC8E_0/f/0/{row}_{column}.jpg",
      "colCount": 3,
      "height": 1536,
      "width": 1536,
      "tags": "ondemand",
      "rowCount": 3,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3BFCEEE9_31B5_2798_4130_2F382382AC8E_0/f/1/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3BFCEEE9_31B5_2798_4130_2F382382AC8E_0/f/2/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "top": {
    "levels": [
     {
      "url": "media/panorama_3BFCEEE9_31B5_2798_4130_2F382382AC8E_0/u/0/{row}_{column}.jpg",
      "colCount": 3,
      "height": 1536,
      "width": 1536,
      "tags": "ondemand",
      "rowCount": 3,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3BFCEEE9_31B5_2798_4130_2F382382AC8E_0/u/1/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3BFCEEE9_31B5_2798_4130_2F382382AC8E_0/u/2/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "right": {
    "levels": [
     {
      "url": "media/panorama_3BFCEEE9_31B5_2798_4130_2F382382AC8E_0/r/0/{row}_{column}.jpg",
      "colCount": 3,
      "height": 1536,
      "width": 1536,
      "tags": "ondemand",
      "rowCount": 3,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3BFCEEE9_31B5_2798_4130_2F382382AC8E_0/r/1/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3BFCEEE9_31B5_2798_4130_2F382382AC8E_0/r/2/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "back": {
    "levels": [
     {
      "url": "media/panorama_3BFCEEE9_31B5_2798_4130_2F382382AC8E_0/b/0/{row}_{column}.jpg",
      "colCount": 3,
      "height": 1536,
      "width": 1536,
      "tags": "ondemand",
      "rowCount": 3,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3BFCEEE9_31B5_2798_4130_2F382382AC8E_0/b/1/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3BFCEEE9_31B5_2798_4130_2F382382AC8E_0/b/2/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "thumbnailUrl": "media/panorama_3BFCEEE9_31B5_2798_4130_2F382382AC8E_t.jpg",
   "bottom": {
    "levels": [
     {
      "url": "media/panorama_3BFCEEE9_31B5_2798_4130_2F382382AC8E_0/d/0/{row}_{column}.jpg",
      "colCount": 3,
      "height": 1536,
      "width": 1536,
      "tags": "ondemand",
      "rowCount": 3,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3BFCEEE9_31B5_2798_4130_2F382382AC8E_0/d/1/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3BFCEEE9_31B5_2798_4130_2F382382AC8E_0/d/2/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "left": {
    "levels": [
     {
      "url": "media/panorama_3BFCEEE9_31B5_2798_4130_2F382382AC8E_0/l/0/{row}_{column}.jpg",
      "colCount": 3,
      "height": 1536,
      "width": 1536,
      "tags": "ondemand",
      "rowCount": 3,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3BFCEEE9_31B5_2798_4130_2F382382AC8E_0/l/1/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3BFCEEE9_31B5_2798_4130_2F382382AC8E_0/l/2/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "class": "CubicPanoramaFrame"
  }
 ],
 "label": "NewLevelSequence1.0000",
 "hfovMin": "150%",
 "id": "panorama_3BFCEEE9_31B5_2798_4130_2F382382AC8E",
 "class": "Panorama",
 "overlays": [
  "this.overlay_24901B5B_31B3_6EB9_41B6_C5D82DB7C01E",
  "this.overlay_243071D4_31B3_1D88_419C_8632D4100E10",
  "this.overlay_27ADF1C8_324F_1D87_41B1_BF4C08E6D82E",
  "this.overlay_08D3A602_3256_F358_41C8_BDA69812BBEA",
  "this.overlay_0D9CD4E9_3255_30A8_41BA_3B72D9137094",
  "this.overlay_08FC9E1A_3255_3368_41C5_49F7EE863123",
  "this.overlay_0892EBE3_3253_10D8_41BD_AF2B3594ACE4"
 ],
 "partial": false,
 "adjacentPanoramas": [
  {
   "backwardYaw": -75.79,
   "yaw": -90.09,
   "distance": 1,
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_3BF41E2B_31B5_6699_41B2_3977352C0B36"
  },
  {
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_3E111196_31D7_3D88_41BD_D0B89D1173DE"
  },
  {
   "backwardYaw": -2.79,
   "yaw": -171.99,
   "distance": 1,
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_3BFCBA35_31B5_2E89_41BD_C682E2F42059"
  }
 ],
 "hfov": 360,
 "pitch": 0,
 "vfov": 180,
 "thumbnailUrl": "media/panorama_3BFCEEE9_31B5_2798_4130_2F382382AC8E_t.jpg",
 "hfovMax": 130
},
{
 "initialPosition": {
  "yaw": 6.75,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "easing": "cubic_in",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "linear",
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "cubic_out",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   }
  ],
  "class": "PanoramaCameraSequence"
 },
 "id": "camera_77F9277E_3253_11AB_41B0_3D4EB762983C",
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10
},
{
 "initialPosition": {
  "yaw": 177.21,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "easing": "cubic_in",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "linear",
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "cubic_out",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   }
  ],
  "class": "PanoramaCameraSequence"
 },
 "id": "camera_775CF70C_3253_116F_41B4_2F0FCD139BCD",
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10
},
{
 "initialPosition": {
  "yaw": 0,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "easing": "cubic_in",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "linear",
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "cubic_out",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   }
  ],
  "class": "PanoramaCameraSequence"
 },
 "id": "panorama_3BFC8212_31B5_1E88_41C0_947395DE71AB_camera",
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10
},
{
 "initialPosition": {
  "yaw": 0,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "easing": "cubic_in",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "linear",
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "cubic_out",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   }
  ],
  "class": "PanoramaCameraSequence"
 },
 "id": "panorama_3EAE769F_31D7_27B9_41C6_5D8492276D31_camera",
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10
},
{
 "initialPosition": {
  "yaw": -177.51,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "easing": "cubic_in",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "linear",
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "cubic_out",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   }
  ],
  "class": "PanoramaCameraSequence"
 },
 "id": "camera_7736D692_3253_1378_41BA_8B28E05764BA",
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10
},
{
 "initialPosition": {
  "yaw": 8.01,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "easing": "cubic_in",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "linear",
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "cubic_out",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   }
  ],
  "class": "PanoramaCameraSequence"
 },
 "id": "camera_70C6A646_3253_13D8_41C8_BCF5C599C7B6",
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10
},
{
 "initialPosition": {
  "yaw": 5.37,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "easing": "cubic_in",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "linear",
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "cubic_out",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   }
  ],
  "class": "PanoramaCameraSequence"
 },
 "id": "camera_7774B6EC_3253_10A8_41C5_6E99125D53B8",
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10
},
{
 "frames": [
  {
   "front": {
    "levels": [
     {
      "url": "media/panorama_3EAE769F_31D7_27B9_41C6_5D8492276D31_0/f/0/{row}_{column}.jpg",
      "colCount": 3,
      "height": 1536,
      "width": 1536,
      "tags": "ondemand",
      "rowCount": 3,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3EAE769F_31D7_27B9_41C6_5D8492276D31_0/f/1/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3EAE769F_31D7_27B9_41C6_5D8492276D31_0/f/2/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "top": {
    "levels": [
     {
      "url": "media/panorama_3EAE769F_31D7_27B9_41C6_5D8492276D31_0/u/0/{row}_{column}.jpg",
      "colCount": 3,
      "height": 1536,
      "width": 1536,
      "tags": "ondemand",
      "rowCount": 3,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3EAE769F_31D7_27B9_41C6_5D8492276D31_0/u/1/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3EAE769F_31D7_27B9_41C6_5D8492276D31_0/u/2/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "right": {
    "levels": [
     {
      "url": "media/panorama_3EAE769F_31D7_27B9_41C6_5D8492276D31_0/r/0/{row}_{column}.jpg",
      "colCount": 3,
      "height": 1536,
      "width": 1536,
      "tags": "ondemand",
      "rowCount": 3,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3EAE769F_31D7_27B9_41C6_5D8492276D31_0/r/1/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3EAE769F_31D7_27B9_41C6_5D8492276D31_0/r/2/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "back": {
    "levels": [
     {
      "url": "media/panorama_3EAE769F_31D7_27B9_41C6_5D8492276D31_0/b/0/{row}_{column}.jpg",
      "colCount": 3,
      "height": 1536,
      "width": 1536,
      "tags": "ondemand",
      "rowCount": 3,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3EAE769F_31D7_27B9_41C6_5D8492276D31_0/b/1/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3EAE769F_31D7_27B9_41C6_5D8492276D31_0/b/2/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "thumbnailUrl": "media/panorama_3EAE769F_31D7_27B9_41C6_5D8492276D31_t.jpg",
   "bottom": {
    "levels": [
     {
      "url": "media/panorama_3EAE769F_31D7_27B9_41C6_5D8492276D31_0/d/0/{row}_{column}.jpg",
      "colCount": 3,
      "height": 1536,
      "width": 1536,
      "tags": "ondemand",
      "rowCount": 3,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3EAE769F_31D7_27B9_41C6_5D8492276D31_0/d/1/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3EAE769F_31D7_27B9_41C6_5D8492276D31_0/d/2/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "left": {
    "levels": [
     {
      "url": "media/panorama_3EAE769F_31D7_27B9_41C6_5D8492276D31_0/l/0/{row}_{column}.jpg",
      "colCount": 3,
      "height": 1536,
      "width": 1536,
      "tags": "ondemand",
      "rowCount": 3,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3EAE769F_31D7_27B9_41C6_5D8492276D31_0/l/1/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3EAE769F_31D7_27B9_41C6_5D8492276D31_0/l/2/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "class": "CubicPanoramaFrame"
  }
 ],
 "label": "3",
 "hfovMin": "150%",
 "id": "panorama_3EAE769F_31D7_27B9_41C6_5D8492276D31",
 "class": "Panorama",
 "overlays": [
  "this.overlay_20A14BBA_31CF_6DFB_41C3_7C97B2B6D117",
  "this.overlay_23684E30_31CD_E687_41C4_B01809E44E33",
  "this.overlay_2E341727_327D_2689_41C5_BC48FBA37AD8",
  "this.overlay_113E26FE_33D5_277B_4197_A3DD2869E306",
  "this.overlay_0C0FFB43_325F_F1D8_4193_E6A280A38CA4",
  "this.overlay_77FF7663_325D_13D8_41C5_74D8B4BC3FFE",
  "this.overlay_7260822B_3253_13A8_4199_8F62358C0118",
  "this.overlay_77FF1965_3255_11D9_41BC_237AA571A039"
 ],
 "partial": false,
 "adjacentPanoramas": [
  {
   "backwardYaw": 27.41,
   "yaw": -160.71,
   "distance": 1,
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_3BF41E2B_31B5_6699_41B2_3977352C0B36"
  },
  {
   "backwardYaw": -174,
   "yaw": 2.49,
   "distance": 1,
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_3BFC97F1_31B5_6588_4198_B9858A962AA2"
  }
 ],
 "hfov": 360,
 "pitch": 0,
 "vfov": 180,
 "thumbnailUrl": "media/panorama_3EAE769F_31D7_27B9_41C6_5D8492276D31_t.jpg",
 "hfovMax": 130
},
{
 "initialPosition": {
  "yaw": 0,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "easing": "cubic_in",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "linear",
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "cubic_out",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   }
  ],
  "class": "PanoramaCameraSequence"
 },
 "id": "panorama_3BFCD072_31B5_3A88_41A4_A904D5741A74_camera",
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10
},
{
 "frames": [
  {
   "front": {
    "levels": [
     {
      "url": "media/panorama_3BFC8212_31B5_1E88_41C0_947395DE71AB_0/f/0/{row}_{column}.jpg",
      "colCount": 3,
      "height": 1536,
      "width": 1536,
      "tags": "ondemand",
      "rowCount": 3,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3BFC8212_31B5_1E88_41C0_947395DE71AB_0/f/1/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3BFC8212_31B5_1E88_41C0_947395DE71AB_0/f/2/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "top": {
    "levels": [
     {
      "url": "media/panorama_3BFC8212_31B5_1E88_41C0_947395DE71AB_0/u/0/{row}_{column}.jpg",
      "colCount": 3,
      "height": 1536,
      "width": 1536,
      "tags": "ondemand",
      "rowCount": 3,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3BFC8212_31B5_1E88_41C0_947395DE71AB_0/u/1/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3BFC8212_31B5_1E88_41C0_947395DE71AB_0/u/2/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "right": {
    "levels": [
     {
      "url": "media/panorama_3BFC8212_31B5_1E88_41C0_947395DE71AB_0/r/0/{row}_{column}.jpg",
      "colCount": 3,
      "height": 1536,
      "width": 1536,
      "tags": "ondemand",
      "rowCount": 3,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3BFC8212_31B5_1E88_41C0_947395DE71AB_0/r/1/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3BFC8212_31B5_1E88_41C0_947395DE71AB_0/r/2/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "back": {
    "levels": [
     {
      "url": "media/panorama_3BFC8212_31B5_1E88_41C0_947395DE71AB_0/b/0/{row}_{column}.jpg",
      "colCount": 3,
      "height": 1536,
      "width": 1536,
      "tags": "ondemand",
      "rowCount": 3,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3BFC8212_31B5_1E88_41C0_947395DE71AB_0/b/1/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3BFC8212_31B5_1E88_41C0_947395DE71AB_0/b/2/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "thumbnailUrl": "media/panorama_3BFC8212_31B5_1E88_41C0_947395DE71AB_t.jpg",
   "bottom": {
    "levels": [
     {
      "url": "media/panorama_3BFC8212_31B5_1E88_41C0_947395DE71AB_0/d/0/{row}_{column}.jpg",
      "colCount": 3,
      "height": 1536,
      "width": 1536,
      "tags": "ondemand",
      "rowCount": 3,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3BFC8212_31B5_1E88_41C0_947395DE71AB_0/d/1/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3BFC8212_31B5_1E88_41C0_947395DE71AB_0/d/2/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "left": {
    "levels": [
     {
      "url": "media/panorama_3BFC8212_31B5_1E88_41C0_947395DE71AB_0/l/0/{row}_{column}.jpg",
      "colCount": 3,
      "height": 1536,
      "width": 1536,
      "tags": "ondemand",
      "rowCount": 3,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3BFC8212_31B5_1E88_41C0_947395DE71AB_0/l/1/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3BFC8212_31B5_1E88_41C0_947395DE71AB_0/l/2/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "class": "CubicPanoramaFrame"
  }
 ],
 "label": "6",
 "hfovMin": "150%",
 "id": "panorama_3BFC8212_31B5_1E88_41C0_947395DE71AB",
 "class": "Panorama",
 "overlays": [
  "this.overlay_23B5FF7C_31B5_257F_41B0_DACE63282C24",
  "this.overlay_232864D6_31B6_FB88_41AD_7402F9AAD63C",
  "this.overlay_15D33274_33D3_FE8F_41B9_F98570C54D08",
  "this.overlay_144CA604_33D3_268F_41BD_E0D5F3E58D5C",
  "this.overlay_03F1E692_3275_7378_41BE_66962669ADC7",
  "this.overlay_0686E991_3272_F178_41B4_768F6486A3E5",
  "this.overlay_03E368BA_3273_10A8_41B5_537DDCA322C3"
 ],
 "partial": false,
 "adjacentPanoramas": [
  {
   "backwardYaw": -45.13,
   "yaw": -48.26,
   "distance": 1,
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_3BFC76D6_31B5_278B_41B8_0A5DB9710072"
  },
  {
   "backwardYaw": 9.64,
   "yaw": -165.83,
   "distance": 1,
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_3BFC7CBA_31B5_6BFB_41B3_E66C40430C60"
  }
 ],
 "hfov": 360,
 "pitch": 0,
 "vfov": 180,
 "thumbnailUrl": "media/panorama_3BFC8212_31B5_1E88_41C0_947395DE71AB_t.jpg",
 "hfovMax": 130
},
{
 "initialPosition": {
  "yaw": 0,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "easing": "cubic_in",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "linear",
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "cubic_out",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   }
  ],
  "class": "PanoramaCameraSequence"
 },
 "id": "panorama_3BF30BB4_31B5_2D8F_41B4_93828EDD7847_camera",
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10
},
{
 "initialPosition": {
  "yaw": 0,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "easing": "cubic_in",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "linear",
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "cubic_out",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   }
  ],
  "class": "PanoramaCameraSequence"
 },
 "id": "panorama_3BFC7CBA_31B5_6BFB_41B3_E66C40430C60_camera",
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10
},
{
 "initialPosition": {
  "yaw": 0,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "easing": "cubic_in",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "linear",
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "cubic_out",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   }
  ],
  "class": "PanoramaCameraSequence"
 },
 "id": "panorama_3BF41E2B_31B5_6699_41B2_3977352C0B36_camera",
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10
},
{
 "initialPosition": {
  "yaw": 0,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "easing": "cubic_in",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "linear",
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "cubic_out",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   }
  ],
  "class": "PanoramaCameraSequence"
 },
 "id": "panorama_3BFC97F1_31B5_6588_4198_B9858A962AA2_camera",
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10
},
{
 "initialPosition": {
  "yaw": 89.91,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "easing": "cubic_in",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "linear",
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "cubic_out",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   }
  ],
  "class": "PanoramaCameraSequence"
 },
 "id": "camera_7797F760_3253_11D7_41C2_7D93CB8AD7C4",
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10
},
{
 "frames": [
  {
   "front": {
    "levels": [
     {
      "url": "media/panorama_3BFCD072_31B5_3A88_41A4_A904D5741A74_0/f/0/{row}_{column}.jpg",
      "colCount": 3,
      "height": 1536,
      "width": 1536,
      "tags": "ondemand",
      "rowCount": 3,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3BFCD072_31B5_3A88_41A4_A904D5741A74_0/f/1/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3BFCD072_31B5_3A88_41A4_A904D5741A74_0/f/2/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "top": {
    "levels": [
     {
      "url": "media/panorama_3BFCD072_31B5_3A88_41A4_A904D5741A74_0/u/0/{row}_{column}.jpg",
      "colCount": 3,
      "height": 1536,
      "width": 1536,
      "tags": "ondemand",
      "rowCount": 3,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3BFCD072_31B5_3A88_41A4_A904D5741A74_0/u/1/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3BFCD072_31B5_3A88_41A4_A904D5741A74_0/u/2/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "right": {
    "levels": [
     {
      "url": "media/panorama_3BFCD072_31B5_3A88_41A4_A904D5741A74_0/r/0/{row}_{column}.jpg",
      "colCount": 3,
      "height": 1536,
      "width": 1536,
      "tags": "ondemand",
      "rowCount": 3,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3BFCD072_31B5_3A88_41A4_A904D5741A74_0/r/1/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3BFCD072_31B5_3A88_41A4_A904D5741A74_0/r/2/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "back": {
    "levels": [
     {
      "url": "media/panorama_3BFCD072_31B5_3A88_41A4_A904D5741A74_0/b/0/{row}_{column}.jpg",
      "colCount": 3,
      "height": 1536,
      "width": 1536,
      "tags": "ondemand",
      "rowCount": 3,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3BFCD072_31B5_3A88_41A4_A904D5741A74_0/b/1/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3BFCD072_31B5_3A88_41A4_A904D5741A74_0/b/2/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "thumbnailUrl": "media/panorama_3BFCD072_31B5_3A88_41A4_A904D5741A74_t.jpg",
   "bottom": {
    "levels": [
     {
      "url": "media/panorama_3BFCD072_31B5_3A88_41A4_A904D5741A74_0/d/0/{row}_{column}.jpg",
      "colCount": 3,
      "height": 1536,
      "width": 1536,
      "tags": "ondemand",
      "rowCount": 3,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3BFCD072_31B5_3A88_41A4_A904D5741A74_0/d/1/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3BFCD072_31B5_3A88_41A4_A904D5741A74_0/d/2/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "left": {
    "levels": [
     {
      "url": "media/panorama_3BFCD072_31B5_3A88_41A4_A904D5741A74_0/l/0/{row}_{column}.jpg",
      "colCount": 3,
      "height": 1536,
      "width": 1536,
      "tags": "ondemand",
      "rowCount": 3,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3BFCD072_31B5_3A88_41A4_A904D5741A74_0/l/1/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3BFCD072_31B5_3A88_41A4_A904D5741A74_0/l/2/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "class": "CubicPanoramaFrame"
  }
 ],
 "label": "9",
 "hfovMin": "150%",
 "id": "panorama_3BFCD072_31B5_3A88_41A4_A904D5741A74",
 "class": "Panorama",
 "overlays": [
  "this.overlay_2279943C_31BD_3AFF_41A7_AC59B42C1EB3",
  "this.overlay_256BA8CA_31BE_EB98_41C6_978CD7B21D2E",
  "this.overlay_174D371F_33DF_26B9_41B3_864FC3EC691F",
  "this.overlay_14B4B9AD_33DF_ED98_41C4_E1AB93A84BA0",
  "this.overlay_04152953_3277_11F9_4195_72FC3E899961",
  "this.overlay_0BB9183B_3275_1FA8_419E_246086CE7F52",
  "this.overlay_0427D83C_3272_FFAF_41B9_575BCCD6C93A",
  "this.overlay_0ABC9B93_3273_3178_41C5_53551163FFE6"
 ],
 "partial": false,
 "adjacentPanoramas": [
  {
   "backwardYaw": 2.61,
   "yaw": -173.25,
   "distance": 1,
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_3BF30BB4_31B5_2D8F_41B4_93828EDD7847"
  },
  {
   "backwardYaw": -174.63,
   "yaw": 10.15,
   "distance": 1,
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_3BFC8571_31B5_3A88_41A3_29EE57876357"
  }
 ],
 "hfov": 360,
 "pitch": 0,
 "vfov": 180,
 "thumbnailUrl": "media/panorama_3BFCD072_31B5_3A88_41A4_A904D5741A74_t.jpg",
 "hfovMax": 130
},
{
 "frames": [
  {
   "front": {
    "levels": [
     {
      "url": "media/panorama_3BFC76D6_31B5_278B_41B8_0A5DB9710072_0/f/0/{row}_{column}.jpg",
      "colCount": 3,
      "height": 1536,
      "width": 1536,
      "tags": "ondemand",
      "rowCount": 3,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3BFC76D6_31B5_278B_41B8_0A5DB9710072_0/f/1/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3BFC76D6_31B5_278B_41B8_0A5DB9710072_0/f/2/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "top": {
    "levels": [
     {
      "url": "media/panorama_3BFC76D6_31B5_278B_41B8_0A5DB9710072_0/u/0/{row}_{column}.jpg",
      "colCount": 3,
      "height": 1536,
      "width": 1536,
      "tags": "ondemand",
      "rowCount": 3,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3BFC76D6_31B5_278B_41B8_0A5DB9710072_0/u/1/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3BFC76D6_31B5_278B_41B8_0A5DB9710072_0/u/2/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "right": {
    "levels": [
     {
      "url": "media/panorama_3BFC76D6_31B5_278B_41B8_0A5DB9710072_0/r/0/{row}_{column}.jpg",
      "colCount": 3,
      "height": 1536,
      "width": 1536,
      "tags": "ondemand",
      "rowCount": 3,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3BFC76D6_31B5_278B_41B8_0A5DB9710072_0/r/1/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3BFC76D6_31B5_278B_41B8_0A5DB9710072_0/r/2/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "back": {
    "levels": [
     {
      "url": "media/panorama_3BFC76D6_31B5_278B_41B8_0A5DB9710072_0/b/0/{row}_{column}.jpg",
      "colCount": 3,
      "height": 1536,
      "width": 1536,
      "tags": "ondemand",
      "rowCount": 3,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3BFC76D6_31B5_278B_41B8_0A5DB9710072_0/b/1/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3BFC76D6_31B5_278B_41B8_0A5DB9710072_0/b/2/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "thumbnailUrl": "media/panorama_3BFC76D6_31B5_278B_41B8_0A5DB9710072_t.jpg",
   "bottom": {
    "levels": [
     {
      "url": "media/panorama_3BFC76D6_31B5_278B_41B8_0A5DB9710072_0/d/0/{row}_{column}.jpg",
      "colCount": 3,
      "height": 1536,
      "width": 1536,
      "tags": "ondemand",
      "rowCount": 3,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3BFC76D6_31B5_278B_41B8_0A5DB9710072_0/d/1/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3BFC76D6_31B5_278B_41B8_0A5DB9710072_0/d/2/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "left": {
    "levels": [
     {
      "url": "media/panorama_3BFC76D6_31B5_278B_41B8_0A5DB9710072_0/l/0/{row}_{column}.jpg",
      "colCount": 3,
      "height": 1536,
      "width": 1536,
      "tags": "ondemand",
      "rowCount": 3,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3BFC76D6_31B5_278B_41B8_0A5DB9710072_0/l/1/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3BFC76D6_31B5_278B_41B8_0A5DB9710072_0/l/2/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "class": "CubicPanoramaFrame"
  }
 ],
 "label": "7",
 "hfovMin": "150%",
 "id": "panorama_3BFC76D6_31B5_278B_41B8_0A5DB9710072",
 "class": "Panorama",
 "overlays": [
  "this.overlay_236CA57C_31B5_E57F_41AA_19DF1003EAD5",
  "this.overlay_25E2EBE6_31B5_2D8B_41C3_5BEDCEAE4D79",
  "this.overlay_00E1A293_327F_3379_41C5_1387581DF657",
  "this.overlay_00DF2429_327D_37A8_41B0_25759616AC1A"
 ],
 "partial": false,
 "adjacentPanoramas": [
  {
   "backwardYaw": -48.26,
   "yaw": -45.13,
   "distance": 1,
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_3BFC8212_31B5_1E88_41C0_947395DE71AB"
  },
  {
   "backwardYaw": -145.49,
   "yaw": 45.44,
   "distance": 1,
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_3BF30BB4_31B5_2D8F_41B4_93828EDD7847"
  }
 ],
 "hfov": 360,
 "pitch": 0,
 "vfov": 180,
 "thumbnailUrl": "media/panorama_3BFC76D6_31B5_278B_41B8_0A5DB9710072_t.jpg",
 "hfovMax": 130
},
{
 "frames": [
  {
   "front": {
    "levels": [
     {
      "url": "media/panorama_3BFC97F1_31B5_6588_4198_B9858A962AA2_0/f/0/{row}_{column}.jpg",
      "colCount": 3,
      "height": 1536,
      "width": 1536,
      "tags": "ondemand",
      "rowCount": 3,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3BFC97F1_31B5_6588_4198_B9858A962AA2_0/f/1/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3BFC97F1_31B5_6588_4198_B9858A962AA2_0/f/2/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "top": {
    "levels": [
     {
      "url": "media/panorama_3BFC97F1_31B5_6588_4198_B9858A962AA2_0/u/0/{row}_{column}.jpg",
      "colCount": 3,
      "height": 1536,
      "width": 1536,
      "tags": "ondemand",
      "rowCount": 3,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3BFC97F1_31B5_6588_4198_B9858A962AA2_0/u/1/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3BFC97F1_31B5_6588_4198_B9858A962AA2_0/u/2/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "right": {
    "levels": [
     {
      "url": "media/panorama_3BFC97F1_31B5_6588_4198_B9858A962AA2_0/r/0/{row}_{column}.jpg",
      "colCount": 3,
      "height": 1536,
      "width": 1536,
      "tags": "ondemand",
      "rowCount": 3,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3BFC97F1_31B5_6588_4198_B9858A962AA2_0/r/1/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3BFC97F1_31B5_6588_4198_B9858A962AA2_0/r/2/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "back": {
    "levels": [
     {
      "url": "media/panorama_3BFC97F1_31B5_6588_4198_B9858A962AA2_0/b/0/{row}_{column}.jpg",
      "colCount": 3,
      "height": 1536,
      "width": 1536,
      "tags": "ondemand",
      "rowCount": 3,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3BFC97F1_31B5_6588_4198_B9858A962AA2_0/b/1/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3BFC97F1_31B5_6588_4198_B9858A962AA2_0/b/2/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "thumbnailUrl": "media/panorama_3BFC97F1_31B5_6588_4198_B9858A962AA2_t.jpg",
   "bottom": {
    "levels": [
     {
      "url": "media/panorama_3BFC97F1_31B5_6588_4198_B9858A962AA2_0/d/0/{row}_{column}.jpg",
      "colCount": 3,
      "height": 1536,
      "width": 1536,
      "tags": "ondemand",
      "rowCount": 3,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3BFC97F1_31B5_6588_4198_B9858A962AA2_0/d/1/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3BFC97F1_31B5_6588_4198_B9858A962AA2_0/d/2/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "left": {
    "levels": [
     {
      "url": "media/panorama_3BFC97F1_31B5_6588_4198_B9858A962AA2_0/l/0/{row}_{column}.jpg",
      "colCount": 3,
      "height": 1536,
      "width": 1536,
      "tags": "ondemand",
      "rowCount": 3,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3BFC97F1_31B5_6588_4198_B9858A962AA2_0/l/1/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3BFC97F1_31B5_6588_4198_B9858A962AA2_0/l/2/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "class": "CubicPanoramaFrame"
  }
 ],
 "label": "4",
 "hfovMin": "150%",
 "id": "panorama_3BFC97F1_31B5_6588_4198_B9858A962AA2",
 "class": "Panorama",
 "overlays": [
  "this.overlay_3F753A1F_31B5_2EB8_41A9_0B224F165A0B",
  "this.overlay_23CBC56E_31B3_1A9B_41A4_4C20732A6D3B",
  "this.overlay_11AD8AB6_33D5_2F88_41AE_60B909408B98",
  "this.overlay_1C691374_3255_31B8_41AE_F73EA443741A",
  "this.overlay_02CBF550_324D_F1F8_41BA_366923ED0866",
  "this.overlay_035BA883_324F_3F58_41BF_96801D3E0386",
  "this.overlay_1C71E339_324D_11A8_41C6_DD96684E5761"
 ],
 "partial": false,
 "adjacentPanoramas": [
  {
   "backwardYaw": -173.87,
   "yaw": 0.89,
   "distance": 1,
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_3BFC7CBA_31B5_6BFB_41B3_E66C40430C60"
  },
  {
   "backwardYaw": 2.49,
   "yaw": -174,
   "distance": 1,
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_3EAE769F_31D7_27B9_41C6_5D8492276D31"
  }
 ],
 "hfov": 360,
 "pitch": 0,
 "vfov": 180,
 "thumbnailUrl": "media/panorama_3BFC97F1_31B5_6588_4198_B9858A962AA2_t.jpg",
 "hfovMax": 130
},
{
 "items": [
  {
   "media": "this.panorama_3BF41E2B_31B5_6699_41B2_3977352C0B36",
   "camera": "this.panorama_3BF41E2B_31B5_6699_41B2_3977352C0B36_camera",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 0, 1)",
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem"
  },
  {
   "media": "this.panorama_3BFC97F1_31B5_6588_4198_B9858A962AA2",
   "camera": "this.panorama_3BFC97F1_31B5_6588_4198_B9858A962AA2_camera",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 1, 2)",
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem"
  },
  {
   "media": "this.panorama_3BFC7CBA_31B5_6BFB_41B3_E66C40430C60",
   "camera": "this.panorama_3BFC7CBA_31B5_6BFB_41B3_E66C40430C60_camera",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 2, 3)",
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem"
  },
  {
   "media": "this.panorama_3BFC8212_31B5_1E88_41C0_947395DE71AB",
   "camera": "this.panorama_3BFC8212_31B5_1E88_41C0_947395DE71AB_camera",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 3, 4)",
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem"
  },
  {
   "media": "this.panorama_3BFC76D6_31B5_278B_41B8_0A5DB9710072",
   "camera": "this.panorama_3BFC76D6_31B5_278B_41B8_0A5DB9710072_camera",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 4, 5)",
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem"
  },
  {
   "media": "this.panorama_3BF30BB4_31B5_2D8F_41B4_93828EDD7847",
   "camera": "this.panorama_3BF30BB4_31B5_2D8F_41B4_93828EDD7847_camera",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 5, 6)",
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem"
  },
  {
   "media": "this.panorama_3BFCD072_31B5_3A88_41A4_A904D5741A74",
   "camera": "this.panorama_3BFCD072_31B5_3A88_41A4_A904D5741A74_camera",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 6, 7)",
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem"
  },
  {
   "media": "this.panorama_3BFC8571_31B5_3A88_41A3_29EE57876357",
   "camera": "this.panorama_3BFC8571_31B5_3A88_41A3_29EE57876357_camera",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 7, 8)",
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem"
  },
  {
   "media": "this.panorama_3BFCBA35_31B5_2E89_41BD_C682E2F42059",
   "camera": "this.panorama_3BFCBA35_31B5_2E89_41BD_C682E2F42059_camera",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 8, 9)",
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem"
  },
  {
   "media": "this.panorama_3BFCEEE9_31B5_2798_4130_2F382382AC8E",
   "camera": "this.panorama_3BFCEEE9_31B5_2798_4130_2F382382AC8E_camera",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 9, 10)",
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem"
  },
  {
   "media": "this.panorama_3E111196_31D7_3D88_41BD_D0B89D1173DE",
   "camera": "this.panorama_3E111196_31D7_3D88_41BD_D0B89D1173DE_camera",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 10, 11)",
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem"
  },
  {
   "media": "this.panorama_3EAE769F_31D7_27B9_41C6_5D8492276D31",
   "end": "this.trigger('tourEnded')",
   "camera": "this.panorama_3EAE769F_31D7_27B9_41C6_5D8492276D31_camera",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 11, 0)",
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem"
  }
 ],
 "id": "mainPlayList",
 "class": "PlayList"
},
{
 "frames": [
  {
   "front": {
    "levels": [
     {
      "url": "media/panorama_3BFCBA35_31B5_2E89_41BD_C682E2F42059_0/f/0/{row}_{column}.jpg",
      "colCount": 3,
      "height": 1536,
      "width": 1536,
      "tags": "ondemand",
      "rowCount": 3,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3BFCBA35_31B5_2E89_41BD_C682E2F42059_0/f/1/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3BFCBA35_31B5_2E89_41BD_C682E2F42059_0/f/2/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "top": {
    "levels": [
     {
      "url": "media/panorama_3BFCBA35_31B5_2E89_41BD_C682E2F42059_0/u/0/{row}_{column}.jpg",
      "colCount": 3,
      "height": 1536,
      "width": 1536,
      "tags": "ondemand",
      "rowCount": 3,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3BFCBA35_31B5_2E89_41BD_C682E2F42059_0/u/1/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3BFCBA35_31B5_2E89_41BD_C682E2F42059_0/u/2/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "right": {
    "levels": [
     {
      "url": "media/panorama_3BFCBA35_31B5_2E89_41BD_C682E2F42059_0/r/0/{row}_{column}.jpg",
      "colCount": 3,
      "height": 1536,
      "width": 1536,
      "tags": "ondemand",
      "rowCount": 3,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3BFCBA35_31B5_2E89_41BD_C682E2F42059_0/r/1/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3BFCBA35_31B5_2E89_41BD_C682E2F42059_0/r/2/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "back": {
    "levels": [
     {
      "url": "media/panorama_3BFCBA35_31B5_2E89_41BD_C682E2F42059_0/b/0/{row}_{column}.jpg",
      "colCount": 3,
      "height": 1536,
      "width": 1536,
      "tags": "ondemand",
      "rowCount": 3,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3BFCBA35_31B5_2E89_41BD_C682E2F42059_0/b/1/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3BFCBA35_31B5_2E89_41BD_C682E2F42059_0/b/2/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "thumbnailUrl": "media/panorama_3BFCBA35_31B5_2E89_41BD_C682E2F42059_t.jpg",
   "bottom": {
    "levels": [
     {
      "url": "media/panorama_3BFCBA35_31B5_2E89_41BD_C682E2F42059_0/d/0/{row}_{column}.jpg",
      "colCount": 3,
      "height": 1536,
      "width": 1536,
      "tags": "ondemand",
      "rowCount": 3,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3BFCBA35_31B5_2E89_41BD_C682E2F42059_0/d/1/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3BFCBA35_31B5_2E89_41BD_C682E2F42059_0/d/2/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "left": {
    "levels": [
     {
      "url": "media/panorama_3BFCBA35_31B5_2E89_41BD_C682E2F42059_0/l/0/{row}_{column}.jpg",
      "colCount": 3,
      "height": 1536,
      "width": 1536,
      "tags": "ondemand",
      "rowCount": 3,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3BFCBA35_31B5_2E89_41BD_C682E2F42059_0/l/1/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3BFCBA35_31B5_2E89_41BD_C682E2F42059_0/l/2/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "class": "CubicPanoramaFrame"
  }
 ],
 "label": "11",
 "hfovMin": "150%",
 "id": "panorama_3BFCBA35_31B5_2E89_41BD_C682E2F42059",
 "class": "Panorama",
 "overlays": [
  "this.overlay_2544EB44_31B3_EE8F_41A0_0202071B679A",
  "this.overlay_24ECBA36_31B5_2E8B_41C3_E81A1C4BC2C9",
  "this.overlay_178B0417_33DF_3A89_41BE_701885FA8ABD",
  "this.overlay_171CE9C0_33DD_2D88_41B9_C93061664D2A",
  "this.overlay_09D7B4BA_3253_70A8_41B2_BEEDE2AD00EA",
  "this.overlay_0C052493_3253_1778_41B6_622216C3992C",
  "this.overlay_0896B663_3255_13D9_41C0_A8FD0101A0FB",
  "this.overlay_0F98BE87_3257_1359_418D_8A122238DADA"
 ],
 "partial": false,
 "adjacentPanoramas": [
  {
   "backwardYaw": -171.99,
   "yaw": -2.79,
   "distance": 1,
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_3BFCEEE9_31B5_2798_4130_2F382382AC8E"
  },
  {
   "backwardYaw": 9.9,
   "yaw": -170.73,
   "distance": 1,
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_3BFC8571_31B5_3A88_41A3_29EE57876357"
  }
 ],
 "hfov": 360,
 "pitch": 0,
 "vfov": 180,
 "thumbnailUrl": "media/panorama_3BFCBA35_31B5_2E89_41BD_C682E2F42059_t.jpg",
 "hfovMax": 130
},
{
 "frames": [
  {
   "front": {
    "levels": [
     {
      "url": "media/panorama_3BFC7CBA_31B5_6BFB_41B3_E66C40430C60_0/f/0/{row}_{column}.jpg",
      "colCount": 3,
      "height": 1536,
      "width": 1536,
      "tags": "ondemand",
      "rowCount": 3,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3BFC7CBA_31B5_6BFB_41B3_E66C40430C60_0/f/1/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3BFC7CBA_31B5_6BFB_41B3_E66C40430C60_0/f/2/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "top": {
    "levels": [
     {
      "url": "media/panorama_3BFC7CBA_31B5_6BFB_41B3_E66C40430C60_0/u/0/{row}_{column}.jpg",
      "colCount": 3,
      "height": 1536,
      "width": 1536,
      "tags": "ondemand",
      "rowCount": 3,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3BFC7CBA_31B5_6BFB_41B3_E66C40430C60_0/u/1/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3BFC7CBA_31B5_6BFB_41B3_E66C40430C60_0/u/2/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "right": {
    "levels": [
     {
      "url": "media/panorama_3BFC7CBA_31B5_6BFB_41B3_E66C40430C60_0/r/0/{row}_{column}.jpg",
      "colCount": 3,
      "height": 1536,
      "width": 1536,
      "tags": "ondemand",
      "rowCount": 3,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3BFC7CBA_31B5_6BFB_41B3_E66C40430C60_0/r/1/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3BFC7CBA_31B5_6BFB_41B3_E66C40430C60_0/r/2/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "back": {
    "levels": [
     {
      "url": "media/panorama_3BFC7CBA_31B5_6BFB_41B3_E66C40430C60_0/b/0/{row}_{column}.jpg",
      "colCount": 3,
      "height": 1536,
      "width": 1536,
      "tags": "ondemand",
      "rowCount": 3,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3BFC7CBA_31B5_6BFB_41B3_E66C40430C60_0/b/1/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3BFC7CBA_31B5_6BFB_41B3_E66C40430C60_0/b/2/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "thumbnailUrl": "media/panorama_3BFC7CBA_31B5_6BFB_41B3_E66C40430C60_t.jpg",
   "bottom": {
    "levels": [
     {
      "url": "media/panorama_3BFC7CBA_31B5_6BFB_41B3_E66C40430C60_0/d/0/{row}_{column}.jpg",
      "colCount": 3,
      "height": 1536,
      "width": 1536,
      "tags": "ondemand",
      "rowCount": 3,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3BFC7CBA_31B5_6BFB_41B3_E66C40430C60_0/d/1/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3BFC7CBA_31B5_6BFB_41B3_E66C40430C60_0/d/2/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "left": {
    "levels": [
     {
      "url": "media/panorama_3BFC7CBA_31B5_6BFB_41B3_E66C40430C60_0/l/0/{row}_{column}.jpg",
      "colCount": 3,
      "height": 1536,
      "width": 1536,
      "tags": "ondemand",
      "rowCount": 3,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3BFC7CBA_31B5_6BFB_41B3_E66C40430C60_0/l/1/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3BFC7CBA_31B5_6BFB_41B3_E66C40430C60_0/l/2/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "class": "CubicPanoramaFrame"
  }
 ],
 "label": "5",
 "hfovMin": "150%",
 "id": "panorama_3BFC7CBA_31B5_6BFB_41B3_E66C40430C60",
 "class": "Panorama",
 "overlays": [
  "this.overlay_205D81D4_31B3_1D8F_41A1_672F64217362",
  "this.overlay_23209C63_31B5_2A89_41B9_A4B6CAC38C41",
  "this.overlay_11BDB279_33D5_3F79_41C5_3325667F1005",
  "this.overlay_169F09F1_33D3_6D89_419C_186A393DEE4E",
  "this.overlay_1DC02E33_3272_F3B8_41C8_B6699A5FD10C",
  "this.overlay_0137BB4F_3273_31E8_41B8_EECD2103450B",
  "this.overlay_1DC353CB_3275_10E9_41A7_6F44C19B5CB5",
  "this.overlay_002BCDDE_3277_10E8_4195_7AE10F7EE25E"
 ],
 "partial": false,
 "adjacentPanoramas": [
  {
   "backwardYaw": 0.89,
   "yaw": -173.87,
   "distance": 1,
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_3BFC97F1_31B5_6588_4198_B9858A962AA2"
  },
  {
   "backwardYaw": -165.83,
   "yaw": 9.64,
   "distance": 1,
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_3BFC8212_31B5_1E88_41C0_947395DE71AB"
  }
 ],
 "hfov": 360,
 "pitch": 0,
 "vfov": 180,
 "thumbnailUrl": "media/panorama_3BFC7CBA_31B5_6BFB_41B3_E66C40430C60_t.jpg",
 "hfovMax": 130
},
{
 "viewerArea": "this.MainViewer",
 "id": "MainViewerVideoPlayer",
 "displayPlaybackBar": true,
 "class": "VideoPlayer"
},
{
 "initialPosition": {
  "yaw": 19.29,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "easing": "cubic_in",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "linear",
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "cubic_out",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   }
  ],
  "class": "PanoramaCameraSequence"
 },
 "id": "camera_77B3573D_3253_11A8_41B1_8FFC192BAD76",
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10
},
{
 "initialPosition": {
  "yaw": -169.85,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "easing": "cubic_in",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "linear",
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "cubic_out",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   }
  ],
  "class": "PanoramaCameraSequence"
 },
 "id": "camera_7750D71D_3253_1168_41AA_4B51AE7A6CDC",
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10
},
{
 "frames": [
  {
   "front": {
    "levels": [
     {
      "url": "media/panorama_3BF41E2B_31B5_6699_41B2_3977352C0B36_0/f/0/{row}_{column}.jpg",
      "colCount": 3,
      "height": 1536,
      "width": 1536,
      "tags": "ondemand",
      "rowCount": 3,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3BF41E2B_31B5_6699_41B2_3977352C0B36_0/f/1/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3BF41E2B_31B5_6699_41B2_3977352C0B36_0/f/2/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "top": {
    "levels": [
     {
      "url": "media/panorama_3BF41E2B_31B5_6699_41B2_3977352C0B36_0/u/0/{row}_{column}.jpg",
      "colCount": 3,
      "height": 1536,
      "width": 1536,
      "tags": "ondemand",
      "rowCount": 3,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3BF41E2B_31B5_6699_41B2_3977352C0B36_0/u/1/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3BF41E2B_31B5_6699_41B2_3977352C0B36_0/u/2/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "right": {
    "levels": [
     {
      "url": "media/panorama_3BF41E2B_31B5_6699_41B2_3977352C0B36_0/r/0/{row}_{column}.jpg",
      "colCount": 3,
      "height": 1536,
      "width": 1536,
      "tags": "ondemand",
      "rowCount": 3,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3BF41E2B_31B5_6699_41B2_3977352C0B36_0/r/1/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3BF41E2B_31B5_6699_41B2_3977352C0B36_0/r/2/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "back": {
    "levels": [
     {
      "url": "media/panorama_3BF41E2B_31B5_6699_41B2_3977352C0B36_0/b/0/{row}_{column}.jpg",
      "colCount": 3,
      "height": 1536,
      "width": 1536,
      "tags": "ondemand",
      "rowCount": 3,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3BF41E2B_31B5_6699_41B2_3977352C0B36_0/b/1/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3BF41E2B_31B5_6699_41B2_3977352C0B36_0/b/2/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "thumbnailUrl": "media/panorama_3BF41E2B_31B5_6699_41B2_3977352C0B36_t.jpg",
   "bottom": {
    "levels": [
     {
      "url": "media/panorama_3BF41E2B_31B5_6699_41B2_3977352C0B36_0/d/0/{row}_{column}.jpg",
      "colCount": 3,
      "height": 1536,
      "width": 1536,
      "tags": "ondemand",
      "rowCount": 3,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3BF41E2B_31B5_6699_41B2_3977352C0B36_0/d/1/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3BF41E2B_31B5_6699_41B2_3977352C0B36_0/d/2/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "left": {
    "levels": [
     {
      "url": "media/panorama_3BF41E2B_31B5_6699_41B2_3977352C0B36_0/l/0/{row}_{column}.jpg",
      "colCount": 3,
      "height": 1536,
      "width": 1536,
      "tags": "ondemand",
      "rowCount": 3,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3BF41E2B_31B5_6699_41B2_3977352C0B36_0/l/1/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3BF41E2B_31B5_6699_41B2_3977352C0B36_0/l/2/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "class": "CubicPanoramaFrame"
  }
 ],
 "label": "2",
 "hfovMin": "150%",
 "id": "panorama_3BF41E2B_31B5_6699_41B2_3977352C0B36",
 "class": "Panorama",
 "overlays": [
  "this.overlay_3C42E7CD_31BD_2599_419C_40A36C524AAB",
  "this.overlay_3F5CEB5F_31B2_EEB8_41B7_34009A138D92",
  "this.overlay_3E2A12AB_31B5_1F99_41AE_6086E5F675AE",
  "this.overlay_1FC9652E_3253_31AB_41B3_142840ABFCD6",
  "this.overlay_1E39E2B9_3253_30A8_41A0_AD619178A0CA",
  "this.overlay_07DFFB41_3257_11D9_41AA_6F549B3D328E",
  "this.overlay_0200E089_3257_0F68_41B8_60614382F269"
 ],
 "partial": false,
 "adjacentPanoramas": [
  {
   "backwardYaw": -160.71,
   "yaw": 27.41,
   "distance": 1,
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_3EAE769F_31D7_27B9_41C6_5D8492276D31"
  },
  {
   "backwardYaw": -1.5,
   "yaw": -174.16,
   "distance": 1,
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_3E111196_31D7_3D88_41BD_D0B89D1173DE"
  },
  {
   "backwardYaw": -90.09,
   "yaw": -75.79,
   "distance": 1,
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_3BFCEEE9_31B5_2798_4130_2F382382AC8E"
  }
 ],
 "hfov": 360,
 "pitch": 0,
 "vfov": 180,
 "thumbnailUrl": "media/panorama_3BF41E2B_31B5_6699_41B2_3977352C0B36_t.jpg",
 "hfovMax": 130
},
{
 "initialPosition": {
  "yaw": 178.5,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "easing": "cubic_in",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "linear",
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "cubic_out",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   }
  ],
  "class": "PanoramaCameraSequence"
 },
 "id": "camera_7784474F_3253_11E8_419D_E5356DF522ED",
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10
},
{
 "initialPosition": {
  "yaw": 0,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "easing": "cubic_in",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "linear",
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "cubic_out",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   }
  ],
  "class": "PanoramaCameraSequence"
 },
 "id": "panorama_3BFC8571_31B5_3A88_41A3_29EE57876357_camera",
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10
},
{
 "items": [
  {
   "media": "this.video_1F95B26B_3253_33A8_41B3_C65CADDDBB27",
   "start": "this.MainViewerVideoPlayer.set('displayPlaybackBar', true); this.changeBackgroundWhilePlay(this.playList_70E2C60C_3253_1368_41AE_926BC277F2AC, 0, '#000000'); this.pauseGlobalAudiosWhilePlayItem(this.playList_70E2C60C_3253_1368_41AE_926BC277F2AC, 0)",
   "begin": "this.fixTogglePlayPauseButton(this.MainViewerVideoPlayer)",
   "player": "this.MainViewerVideoPlayer",
   "class": "VideoPlayListItem"
  }
 ],
 "id": "playList_70E2C60C_3253_1368_41AE_926BC277F2AC",
 "class": "PlayList"
},
{
 "thumbnailUrl": "media/video_1F95B26B_3253_33A8_41B3_C65CADDDBB27_t.jpg",
 "scaleMode": "fit_inside",
 "class": "Video",
 "width": 1280,
 "label": "Konka video 02",
 "loop": false,
 "id": "video_1F95B26B_3253_33A8_41B3_C65CADDDBB27",
 "height": 720,
 "video": {
  "width": 1280,
  "mp4Url": "media/video_1F95B26B_3253_33A8_41B3_C65CADDDBB27.mp4",
  "class": "VideoResource",
  "height": 720
 }
},
{
 "initialPosition": {
  "yaw": 104.21,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "easing": "cubic_in",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "linear",
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "cubic_out",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   }
  ],
  "class": "PanoramaCameraSequence"
 },
 "id": "camera_774816FC_3253_10AF_41C1_0DDE324FD7B6",
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10
},
{
 "initialPosition": {
  "yaw": 131.74,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "easing": "cubic_in",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "linear",
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "cubic_out",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   }
  ],
  "class": "PanoramaCameraSequence"
 },
 "id": "camera_70F22626_3253_1358_41B6_1EF92A1064DA",
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10
},
{
 "initialPosition": {
  "yaw": 0,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "easing": "cubic_in",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "linear",
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "cubic_out",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   }
  ],
  "class": "PanoramaCameraSequence"
 },
 "id": "panorama_3BFCEEE9_31B5_2798_4130_2F382382AC8E_camera",
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10
},
{
 "initialPosition": {
  "yaw": 5.84,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "easing": "cubic_in",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "linear",
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "cubic_out",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   }
  ],
  "class": "PanoramaCameraSequence"
 },
 "id": "camera_77E8276E_3253_11A8_41C8_276D0B104AF0",
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10
},
{
 "initialPosition": {
  "yaw": 34.51,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "easing": "cubic_in",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "linear",
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "cubic_out",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   }
  ],
  "class": "PanoramaCameraSequence"
 },
 "id": "camera_70CCC636_3253_13B8_41AB_6914048609B9",
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10
},
{
 "initialPosition": {
  "yaw": 0,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "easing": "cubic_in",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "linear",
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "cubic_out",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   }
  ],
  "class": "PanoramaCameraSequence"
 },
 "id": "panorama_3BFC76D6_31B5_278B_41B8_0A5DB9710072_camera",
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10
},
{
 "displayPlaybackBar": true,
 "mouseControlMode": "drag_acceleration",
 "viewerArea": "this.MainViewer",
 "gyroscopeVerticalDraggingEnabled": true,
 "id": "MainViewerPanoramaPlayer",
 "touchControlMode": "drag_rotation",
 "class": "PanoramaPlayer"
},
{
 "initialPosition": {
  "yaw": 134.87,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "easing": "cubic_in",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "linear",
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "cubic_out",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   }
  ],
  "class": "PanoramaCameraSequence"
 },
 "id": "camera_70D42666_3253_13D8_41BC_CEDF7D5A1B94",
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10
},
{
 "frames": [
  {
   "front": {
    "levels": [
     {
      "url": "media/panorama_3BFC8571_31B5_3A88_41A3_29EE57876357_0/f/0/{row}_{column}.jpg",
      "colCount": 3,
      "height": 1536,
      "width": 1536,
      "tags": "ondemand",
      "rowCount": 3,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3BFC8571_31B5_3A88_41A3_29EE57876357_0/f/1/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3BFC8571_31B5_3A88_41A3_29EE57876357_0/f/2/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "top": {
    "levels": [
     {
      "url": "media/panorama_3BFC8571_31B5_3A88_41A3_29EE57876357_0/u/0/{row}_{column}.jpg",
      "colCount": 3,
      "height": 1536,
      "width": 1536,
      "tags": "ondemand",
      "rowCount": 3,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3BFC8571_31B5_3A88_41A3_29EE57876357_0/u/1/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3BFC8571_31B5_3A88_41A3_29EE57876357_0/u/2/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "right": {
    "levels": [
     {
      "url": "media/panorama_3BFC8571_31B5_3A88_41A3_29EE57876357_0/r/0/{row}_{column}.jpg",
      "colCount": 3,
      "height": 1536,
      "width": 1536,
      "tags": "ondemand",
      "rowCount": 3,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3BFC8571_31B5_3A88_41A3_29EE57876357_0/r/1/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3BFC8571_31B5_3A88_41A3_29EE57876357_0/r/2/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "back": {
    "levels": [
     {
      "url": "media/panorama_3BFC8571_31B5_3A88_41A3_29EE57876357_0/b/0/{row}_{column}.jpg",
      "colCount": 3,
      "height": 1536,
      "width": 1536,
      "tags": "ondemand",
      "rowCount": 3,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3BFC8571_31B5_3A88_41A3_29EE57876357_0/b/1/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3BFC8571_31B5_3A88_41A3_29EE57876357_0/b/2/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "thumbnailUrl": "media/panorama_3BFC8571_31B5_3A88_41A3_29EE57876357_t.jpg",
   "bottom": {
    "levels": [
     {
      "url": "media/panorama_3BFC8571_31B5_3A88_41A3_29EE57876357_0/d/0/{row}_{column}.jpg",
      "colCount": 3,
      "height": 1536,
      "width": 1536,
      "tags": "ondemand",
      "rowCount": 3,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3BFC8571_31B5_3A88_41A3_29EE57876357_0/d/1/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3BFC8571_31B5_3A88_41A3_29EE57876357_0/d/2/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "left": {
    "levels": [
     {
      "url": "media/panorama_3BFC8571_31B5_3A88_41A3_29EE57876357_0/l/0/{row}_{column}.jpg",
      "colCount": 3,
      "height": 1536,
      "width": 1536,
      "tags": "ondemand",
      "rowCount": 3,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3BFC8571_31B5_3A88_41A3_29EE57876357_0/l/1/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_3BFC8571_31B5_3A88_41A3_29EE57876357_0/l/2/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "class": "CubicPanoramaFrame"
  }
 ],
 "label": "10",
 "hfovMin": "150%",
 "id": "panorama_3BFC8571_31B5_3A88_41A3_29EE57876357",
 "class": "Panorama",
 "overlays": [
  "this.overlay_25CF20F5_31BF_1B88_41AB_5C96082AF398",
  "this.overlay_24CE7B2D_31BD_2E99_41C7_FE624E64B3A8",
  "this.overlay_1794A075_33DF_3A89_41B8_927B41E28C2B",
  "this.overlay_0A376BBB_324D_70A8_41C6_B5F1917CE2CC",
  "this.overlay_08D3C795_324F_1179_41B3_1FAA968E515F",
  "this.overlay_0BDB22D3_324F_70F8_41C9_1BDE8499A570",
  "this.overlay_0A60B5BD_324D_10A9_41C1_DF401B8BB4A9"
 ],
 "partial": false,
 "adjacentPanoramas": [
  {
   "backwardYaw": 10.15,
   "yaw": -174.63,
   "distance": 1,
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_3BFCD072_31B5_3A88_41A4_A904D5741A74"
  },
  {
   "backwardYaw": -170.73,
   "yaw": 9.9,
   "distance": 1,
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_3BFCBA35_31B5_2E89_41BD_C682E2F42059"
  }
 ],
 "hfov": 360,
 "pitch": 0,
 "vfov": 180,
 "thumbnailUrl": "media/panorama_3BFC8571_31B5_3A88_41A3_29EE57876357_t.jpg",
 "hfovMax": 130
},
{
 "initialPosition": {
  "yaw": 6,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "easing": "cubic_in",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "linear",
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "cubic_out",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   }
  ],
  "class": "PanoramaCameraSequence"
 },
 "id": "camera_776AE6CE_3253_10E8_4193_62D2F9721680",
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10
},
{
 "initialPosition": {
  "yaw": -170.36,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "easing": "cubic_in",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "linear",
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "cubic_out",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   }
  ],
  "class": "PanoramaCameraSequence"
 },
 "id": "camera_772A0676_3253_13BB_41C8_60030B38FADE",
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10
},
{
 "items": [
  {
   "media": "this.video_1E8ED882_33CD_6B8B_41A9_EF9775625568",
   "start": "this.MainViewerVideoPlayer.set('displayPlaybackBar', true); this.changeBackgroundWhilePlay(this.playList_70E2E60C_3253_1368_41A8_E5F1F25605CF, 0, '#000000'); this.pauseGlobalAudiosWhilePlayItem(this.playList_70E2E60C_3253_1368_41A8_E5F1F25605CF, 0)",
   "begin": "this.fixTogglePlayPauseButton(this.MainViewerVideoPlayer)",
   "player": "this.MainViewerVideoPlayer",
   "class": "VideoPlayListItem"
  }
 ],
 "id": "playList_70E2E60C_3253_1368_41A8_E5F1F25605CF",
 "class": "PlayList"
},
{
 "initialPosition": {
  "yaw": -134.56,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "easing": "cubic_in",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "linear",
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "cubic_out",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   }
  ],
  "class": "PanoramaCameraSequence"
 },
 "id": "camera_77CCF78C_3253_116F_41C4_577A22C1AC4B",
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10
},
{
 "initialPosition": {
  "yaw": -152.59,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "easing": "cubic_in",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "linear",
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "cubic_out",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   }
  ],
  "class": "PanoramaCameraSequence"
 },
 "id": "camera_771426C0_3253_10D8_41B1_4F129AB64670",
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10
},
{
 "initialPosition": {
  "yaw": -170.1,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "easing": "cubic_in",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "linear",
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "cubic_out",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   }
  ],
  "class": "PanoramaCameraSequence"
 },
 "id": "camera_70DDA657_3253_13F8_418A_7160CEF51B83",
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10
},
{
 "initialPosition": {
  "yaw": 9.27,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "easing": "cubic_in",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "linear",
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "cubic_out",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   }
  ],
  "class": "PanoramaCameraSequence"
 },
 "id": "camera_77A1D72D_3253_11A8_41C3_30EED5AFFC12",
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10
},
{
 "items": [
  {
   "media": "this.video_1E7538E8_3253_10A8_41AC_7DF9F64E3A20",
   "start": "this.MainViewerVideoPlayer.set('displayPlaybackBar', true); this.changeBackgroundWhilePlay(this.playList_70E2F60C_3253_1368_418D_A68E9203228A, 0, '#000000'); this.pauseGlobalAudiosWhilePlayItem(this.playList_70E2F60C_3253_1368_418D_A68E9203228A, 0)",
   "begin": "this.fixTogglePlayPauseButton(this.MainViewerVideoPlayer)",
   "player": "this.MainViewerVideoPlayer",
   "class": "VideoPlayListItem"
  }
 ],
 "id": "playList_70E2F60C_3253_1368_418D_A68E9203228A",
 "class": "PlayList"
},
{
 "playbackBarHeadShadowHorizontalLength": 0,
 "progressBarBorderSize": 0,
 "id": "MainViewer",
 "width": "100%",
 "playbackBarProgressBorderRadius": 0,
 "progressBarBorderRadius": 0,
 "toolTipShadowOpacity": 1,
 "playbackBarBorderRadius": 0,
 "toolTipFontStyle": "normal",
 "playbackBarProgressBorderColor": "#000000",
 "minHeight": 50,
 "toolTipFontFamily": "Arial",
 "propagateClick": false,
 "toolTipTextShadowOpacity": 0,
 "playbackBarHeadBorderRadius": 0,
 "progressLeft": 0,
 "playbackBarHeadBorderSize": 0,
 "playbackBarProgressOpacity": 1,
 "playbackBarBorderSize": 0,
 "transitionDuration": 500,
 "paddingRight": 0,
 "minWidth": 100,
 "playbackBarBackgroundOpacity": 1,
 "height": "100%",
 "toolTipFontColor": "#606060",
 "playbackBarHeadBorderColor": "#000000",
 "vrPointerSelectionColor": "#FF6600",
 "toolTipBackgroundColor": "#F6F6F6",
 "class": "ViewerArea",
 "toolTipShadowHorizontalLength": 0,
 "playbackBarHeadShadowColor": "#000000",
 "toolTipShadowVerticalLength": 0,
 "borderSize": 0,
 "progressRight": 0,
 "firstTransitionDuration": 0,
 "progressOpacity": 1,
 "playbackBarHeadBackgroundColor": [
  "#111111",
  "#666666"
 ],
 "vrPointerSelectionTime": 2000,
 "progressBarBackgroundColorDirection": "vertical",
 "progressBottom": 0,
 "playbackBarHeadShadowVerticalLength": 0,
 "progressHeight": 10,
 "playbackBarHeadShadow": true,
 "shadow": false,
 "playbackBarHeadBackgroundColorDirection": "vertical",
 "progressBackgroundOpacity": 1,
 "playbackBarProgressBackgroundColor": [
  "#3399FF"
 ],
 "playbackBarOpacity": 1,
 "toolTipPaddingRight": 6,
 "playbackBarHeadShadowOpacity": 0.7,
 "toolTipBorderSize": 1,
 "toolTipPaddingLeft": 6,
 "toolTipPaddingTop": 4,
 "vrPointerColor": "#FFFFFF",
 "toolTipDisplayTime": 600,
 "progressBarOpacity": 1,
 "playbackBarBorderColor": "#FFFFFF",
 "progressBorderSize": 0,
 "transitionMode": "blending",
 "displayTooltipInTouchScreens": true,
 "toolTipBorderRadius": 3,
 "borderRadius": 0,
 "progressBorderRadius": 0,
 "playbackBarProgressBackgroundColorRatios": [
  0
 ],
 "playbackBarLeft": 0,
 "progressBackgroundColorRatios": [
  0
 ],
 "playbackBarHeadHeight": 15,
 "playbackBarHeadShadowBlurRadius": 3,
 "playbackBarHeadBackgroundColorRatios": [
  0,
  1
 ],
 "progressBarBorderColor": "#000000",
 "toolTipBorderColor": "#767676",
 "progressBarBackgroundColorRatios": [
  0
 ],
 "progressBackgroundColorDirection": "vertical",
 "toolTipShadowSpread": 0,
 "toolTipShadowBlurRadius": 3,
 "playbackBarBottom": 5,
 "toolTipTextShadowColor": "#000000",
 "toolTipOpacity": 1,
 "playbackBarHeadOpacity": 1,
 "progressBarBackgroundColor": [
  "#3399FF"
 ],
 "paddingTop": 0,
 "progressBorderColor": "#000000",
 "toolTipPaddingBottom": 4,
 "paddingBottom": 0,
 "toolTipFontSize": "1.11vmin",
 "toolTipTextShadowBlurRadius": 3,
 "progressBackgroundColor": [
  "#FFFFFF"
 ],
 "paddingLeft": 0,
 "playbackBarProgressBackgroundColorDirection": "vertical",
 "toolTipShadowColor": "#333333",
 "playbackBarBackgroundColor": [
  "#FFFFFF"
 ],
 "data": {
  "name": "Main Viewer"
 },
 "playbackBarHeight": 10,
 "playbackBarHeadWidth": 6,
 "playbackBarBackgroundColorDirection": "vertical",
 "toolTipFontWeight": "normal",
 "playbackBarProgressBorderSize": 0,
 "playbackBarRight": 0
},
{
 "horizontalAlign": "left",
 "scrollBarOpacity": 0.5,
 "id": "Container_2C8AD214_33D5_1E8F_419B_3848F8412B84",
 "left": "10%",
 "children": [
  "this.WebFrame_2CF90E2B_33D3_6699_41BC_9DCABF9922A2",
  "this.IconButton_2C847324_33D5_7E8F_41B4_87A2CA0852C9"
 ],
 "scrollBarVisible": "rollOver",
 "backgroundOpacity": 0.3,
 "overflow": "scroll",
 "width": "80%",
 "scrollBarMargin": 2,
 "borderRadius": 0,
 "backgroundColorRatios": [
  0,
  1
 ],
 "propagateClick": false,
 "minHeight": 1,
 "scrollBarWidth": 10,
 "paddingRight": 0,
 "bottom": "10%",
 "backgroundColor": [
  "#000000",
  "#000000"
 ],
 "verticalAlign": "top",
 "minWidth": 1,
 "layout": "absolute",
 "height": "80%",
 "borderSize": 0,
 "class": "Container",
 "paddingTop": 0,
 "backgroundColorDirection": "vertical",
 "paddingBottom": 0,
 "gap": 10,
 "paddingLeft": 0,
 "contentOpaque": false,
 "scrollBarColor": "#000000",
 "data": {
  "name": "Pop-up laptop"
 },
 "shadow": false,
 "visible": false
},
{
 "horizontalAlign": "left",
 "scrollBarOpacity": 0.5,
 "id": "Container_2C2133EB_33F6_FD99_419B_00D75CD83657",
 "left": "10%",
 "children": [
  "this.WebFrame_2DB3E324_33F3_FE8F_4199_8E2625C44886",
  "this.IconButton_2DF0A5D8_33F3_6587_41C4_CA141B3372B9"
 ],
 "scrollBarVisible": "rollOver",
 "backgroundOpacity": 0.3,
 "overflow": "scroll",
 "width": "80%",
 "scrollBarMargin": 2,
 "borderRadius": 0,
 "backgroundColorRatios": [
  0,
  1
 ],
 "propagateClick": false,
 "minHeight": 1,
 "scrollBarWidth": 10,
 "top": "10%",
 "paddingRight": 0,
 "backgroundColor": [
  "#FFFFFF",
  "#FFFFFF"
 ],
 "verticalAlign": "top",
 "minWidth": 1,
 "layout": "absolute",
 "height": "80%",
 "borderSize": 0,
 "class": "Container",
 "paddingTop": 0,
 "backgroundColorDirection": "vertical",
 "paddingBottom": 0,
 "gap": 10,
 "paddingLeft": 0,
 "contentOpaque": false,
 "scrollBarColor": "#000000",
 "data": {
  "name": "Pop-Up TV"
 },
 "shadow": false,
 "visible": false
},
{
 "horizontalAlign": "left",
 "scrollBarOpacity": 0.5,
 "id": "Container_2C8B371A_33FD_26BB_41C0_8A60605ECE48",
 "left": "10%",
 "children": [
  "this.WebFrame_2D174B5C_33F3_2EB8_41C3_7EFBE6827915",
  "this.IconButton_2DD748F9_33F3_EB78_41C8_13C03D54AA2C"
 ],
 "scrollBarVisible": "rollOver",
 "backgroundOpacity": 0.3,
 "overflow": "scroll",
 "width": "80%",
 "scrollBarMargin": 2,
 "borderRadius": 0,
 "backgroundColorRatios": [
  0,
  1
 ],
 "propagateClick": false,
 "minHeight": 1,
 "scrollBarWidth": 10,
 "top": "10%",
 "paddingRight": 0,
 "backgroundColor": [
  "#FFFFFF",
  "#FFFFFF"
 ],
 "verticalAlign": "top",
 "minWidth": 1,
 "layout": "absolute",
 "height": "80%",
 "borderSize": 0,
 "class": "Container",
 "paddingTop": 0,
 "backgroundColorDirection": "vertical",
 "paddingBottom": 0,
 "gap": 10,
 "paddingLeft": 0,
 "contentOpaque": false,
 "scrollBarColor": "#000000",
 "data": {
  "name": "Pop-up Oven"
 },
 "shadow": false,
 "visible": false
},
{
 "horizontalAlign": "left",
 "scrollBarOpacity": 0.5,
 "id": "Container_2DCF09C0_33F5_2D87_41A5_4428FE9FED25",
 "backgroundOpacity": 0.3,
 "children": [
  "this.WebFrame_13FBBB3F_33F3_2EF9_41B2_13AC96536A93",
  "this.IconButton_13B5F0BB_33F3_1BF9_41AB_C760EEA1C7C5"
 ],
 "scrollBarVisible": "rollOver",
 "right": "10%",
 "width": "80%",
 "scrollBarMargin": 2,
 "borderRadius": 0,
 "overflow": "scroll",
 "backgroundColorRatios": [
  0,
  1
 ],
 "propagateClick": false,
 "minHeight": 1,
 "scrollBarWidth": 10,
 "paddingRight": 0,
 "bottom": "10%",
 "backgroundColor": [
  "#FFFFFF",
  "#FFFFFF"
 ],
 "verticalAlign": "top",
 "minWidth": 1,
 "layout": "absolute",
 "height": "80%",
 "borderSize": 0,
 "class": "Container",
 "paddingTop": 0,
 "backgroundColorDirection": "vertical",
 "paddingBottom": 0,
 "gap": 10,
 "paddingLeft": 0,
 "contentOpaque": false,
 "scrollBarColor": "#000000",
 "data": {
  "name": "Pop-up Washing"
 },
 "shadow": false,
 "visible": false
},
{
 "horizontalAlign": "left",
 "scrollBarOpacity": 0.5,
 "id": "Container_12312C9E_33CF_6BBB_41C0_519E8AEA4317",
 "backgroundOpacity": 0.3,
 "children": [
  "this.WebFrame_134C9898_33CD_EBB8_41C6_E9B2F8CD7B32",
  "this.IconButton_128389BB_33CD_EDF9_41C5_2210A27D59EF"
 ],
 "scrollBarVisible": "rollOver",
 "right": "10%",
 "width": "80%",
 "scrollBarMargin": 2,
 "borderRadius": 0,
 "overflow": "scroll",
 "backgroundColorRatios": [
  0,
  1
 ],
 "propagateClick": false,
 "minHeight": 1,
 "scrollBarWidth": 10,
 "top": "10%",
 "paddingRight": 0,
 "backgroundColor": [
  "#FFFFFF",
  "#FFFFFF"
 ],
 "verticalAlign": "top",
 "minWidth": 1,
 "layout": "absolute",
 "height": "80%",
 "borderSize": 0,
 "class": "Container",
 "paddingTop": 0,
 "backgroundColorDirection": "vertical",
 "paddingBottom": 0,
 "gap": 10,
 "paddingLeft": 0,
 "contentOpaque": false,
 "scrollBarColor": "#000000",
 "data": {
  "name": "Pop-Up Refrigerator"
 },
 "shadow": false,
 "visible": false
},
{
 "useHandCursor": true,
 "maps": [
  {
   "image": {
    "levels": [
     {
      "url": "media/panorama_3BF30BB4_31B5_2D8F_41B4_93828EDD7847_0_HS_0_0_0_map.gif",
      "width": 28,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ],
    "class": "ImageResource"
   },
   "yaw": 2.61,
   "hfov": 13.35,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -27.22
  }
 ],
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_3BFCD072_31B5_3A88_41A4_A904D5741A74, this.camera_77F9277E_3253_11AB_41B0_3D4EB762983C); this.mainPlayList.set('selectedIndex', 6)",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "image": "this.AnimatedImageResource_10A34C58_3273_EAB8_41B0_4231B8563952",
   "pitch": -27.22,
   "yaw": 2.61,
   "hfov": 13.35,
   "distance": 100
  }
 ],
 "id": "overlay_22E46894_31B3_6B8F_41C4_85588AB3B8CE",
 "data": {
  "label": "Circle Arrow 02a"
 },
 "class": "HotspotPanoramaOverlay"
},
{
 "useHandCursor": true,
 "maps": [
  {
   "image": {
    "levels": [
     {
      "url": "media/panorama_3BF30BB4_31B5_2D8F_41B4_93828EDD7847_0_HS_1_0_0_map.gif",
      "width": 28,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ],
    "class": "ImageResource"
   },
   "yaw": -145.49,
   "hfov": 14.56,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -17.55
  }
 ],
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_3BFC76D6_31B5_278B_41B8_0A5DB9710072, this.camera_77CCF78C_3253_116F_41C4_577A22C1AC4B); this.mainPlayList.set('selectedIndex', 4)",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "image": "this.AnimatedImageResource_10A3DC59_3273_EAB9_41C2_2D7FAC88B5CD",
   "pitch": -17.55,
   "yaw": -145.49,
   "hfov": 14.56,
   "distance": 100
  }
 ],
 "id": "overlay_22B471FC_31BD_3D7F_41BE_F1832EA86644",
 "data": {
  "label": "Circle Arrow 02a"
 },
 "class": "HotspotPanoramaOverlay"
},
{
 "useHandCursor": true,
 "maps": [
  {
   "image": {
    "levels": [
     {
      "url": "media/panorama_3BF30BB4_31B5_2D8F_41B4_93828EDD7847_0_HS_2_0_0_map.gif",
      "width": 17,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ],
    "class": "ImageResource"
   },
   "yaw": -113.35,
   "hfov": 21.64,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -5.87
  }
 ],
 "areas": [
  {
   "click": "this.setComponentVisibility(this.Container_12312C9E_33CF_6BBB_41C0_519E8AEA4317, true, 0, null, null, false)",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "items": [
  {
   "yaw": -113.35,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 50,
   "image": {
    "levels": [
     {
      "url": "media/panorama_3BF30BB4_31B5_2D8F_41B4_93828EDD7847_0_HS_2_0.png",
      "width": 247,
      "class": "ImageResourceLevel",
      "height": 220
     }
    ],
    "class": "ImageResource"
   },
   "pitch": -5.87,
   "hfov": 21.64
  }
 ],
 "id": "overlay_176578D7_33DD_2B89_41C8_2F3ABC6AEAC2",
 "data": {
  "label": "Image"
 },
 "class": "HotspotPanoramaOverlay"
},
{
 "useHandCursor": true,
 "maps": [
  {
   "image": {
    "levels": [
     {
      "url": "media/panorama_3BF30BB4_31B5_2D8F_41B4_93828EDD7847_0_HS_3_0_0_map.gif",
      "width": 17,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ],
    "class": "ImageResource"
   },
   "yaw": -78.68,
   "hfov": 21.05,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -14.67
  }
 ],
 "areas": [
  {
   "click": "this.setComponentVisibility(this.Container_2DCF09C0_33F5_2D87_41A5_4428FE9FED25, true, 0, null, null, false)",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "items": [
  {
   "yaw": -78.68,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 50,
   "image": {
    "levels": [
     {
      "url": "media/panorama_3BF30BB4_31B5_2D8F_41B4_93828EDD7847_0_HS_3_0.png",
      "width": 247,
      "class": "ImageResourceLevel",
      "height": 220
     }
    ],
    "class": "ImageResource"
   },
   "pitch": -14.67,
   "hfov": 21.05
  }
 ],
 "id": "overlay_14F14217_33DD_1E89_41C9_69FE674A4A58",
 "data": {
  "label": "Image"
 },
 "class": "HotspotPanoramaOverlay"
},
{
 "rotationX": -17.64,
 "blending": 0.01,
 "id": "overlay_07FC64FA_3273_10A8_41A8_B26EC8F92879",
 "class": "VideoPanoramaOverlay",
 "roll": -3.96,
 "loop": true,
 "image": {
  "levels": [
   {
    "url": "media/overlay_07FC64FA_3273_10A8_41A8_B26EC8F92879_t.jpg",
    "width": 1280,
    "class": "ImageResourceLevel",
    "height": 720
   }
  ],
  "class": "ImageResource"
 },
 "pitch": 17.7,
 "useHandCursor": true,
 "yaw": 109.06,
 "autoplay": true,
 "vfov": 40.22,
 "rotationY": 17.68,
 "hfov": 67.37,
 "enabledInCardboard": true,
 "distance": 50,
 "videoVisibleOnStop": false,
 "data": {
  "label": "Video"
 },
 "video": {
  "width": 1280,
  "mp4Url": "media/video_1F95B26B_3253_33A8_41B3_C65CADDDBB27.mp4",
  "class": "VideoResource",
  "height": 720
 }
},
{
 "rotationX": -7.1,
 "blending": 0.01,
 "id": "overlay_07FDACD3_3273_70F8_41B9_7AB48C0B6B77",
 "class": "VideoPanoramaOverlay",
 "roll": -7.36,
 "loop": true,
 "image": {
  "levels": [
   {
    "url": "media/overlay_07FDACD3_3273_70F8_41B9_7AB48C0B6B77_t.jpg",
    "width": 1280,
    "class": "ImageResourceLevel",
    "height": 720
   }
  ],
  "class": "ImageResource"
 },
 "pitch": 2.92,
 "useHandCursor": true,
 "yaw": -35.04,
 "autoplay": true,
 "vfov": 11.58,
 "rotationY": 52.57,
 "hfov": 20.42,
 "enabledInCardboard": true,
 "distance": 50,
 "videoVisibleOnStop": false,
 "data": {
  "label": "Video"
 },
 "video": {
  "width": 1280,
  "mp4Url": "media/video_1E7538E8_3253_10A8_41AC_7DF9F64E3A20.mp4",
  "class": "VideoResource",
  "height": 720
 }
},
{
 "rotationX": -18.13,
 "blending": 0.01,
 "id": "overlay_04FD355D_3275_71E8_41C2_6409E96DCD08",
 "class": "VideoPanoramaOverlay",
 "roll": 17.54,
 "loop": true,
 "image": {
  "levels": [
   {
    "url": "media/overlay_04FD355D_3275_71E8_41C2_6409E96DCD08_t.jpg",
    "width": 1280,
    "class": "ImageResourceLevel",
    "height": 720
   }
  ],
  "class": "ImageResource"
 },
 "pitch": 3.39,
 "useHandCursor": true,
 "yaw": 17.04,
 "autoplay": true,
 "vfov": 13.43,
 "rotationY": -71.38,
 "hfov": 23.27,
 "enabledInCardboard": true,
 "distance": 50,
 "videoVisibleOnStop": false,
 "data": {
  "label": "Video"
 },
 "video": {
  "width": 1280,
  "mp4Url": "media/video_1E7538E8_3253_10A8_41AC_7DF9F64E3A20.mp4",
  "class": "VideoResource",
  "height": 720
 }
},
{
 "useHandCursor": true,
 "maps": [
  {
   "image": {
    "levels": [
     {
      "url": "media/panorama_3E111196_31D7_3D88_41BD_D0B89D1173DE_0_HS_0_0_0_map.gif",
      "width": 28,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ],
    "class": "ImageResource"
   },
   "yaw": -1.5,
   "hfov": 14.66,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -15.11
  }
 ],
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_3BF41E2B_31B5_6699_41B2_3977352C0B36, this.camera_77E8276E_3253_11A8_41C8_276D0B104AF0); this.mainPlayList.set('selectedIndex', 0)",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "image": "this.AnimatedImageResource_10A04C5B_3273_EAB9_41C8_43F5E95B608B",
   "pitch": -15.11,
   "yaw": -1.5,
   "hfov": 14.66,
   "distance": 100
  }
 ],
 "id": "overlay_21314D4D_31CD_2A99_41C8_D8D0C48A49B3",
 "data": {
  "label": "Circle Arrow 02a"
 },
 "class": "HotspotPanoramaOverlay"
},
{
 "rotationX": -7.25,
 "blending": 0.01,
 "id": "overlay_0CDDA097_325D_0F78_4190_DB8864AE4211",
 "class": "VideoPanoramaOverlay",
 "roll": -8.59,
 "loop": true,
 "image": {
  "levels": [
   {
    "url": "media/overlay_0CDDA097_325D_0F78_4190_DB8864AE4211_t.jpg",
    "width": 1280,
    "class": "ImageResourceLevel",
    "height": 720
   }
  ],
  "class": "ImageResource"
 },
 "pitch": 2.45,
 "useHandCursor": true,
 "yaw": -16.64,
 "autoplay": true,
 "vfov": 6.68,
 "rotationY": 71.71,
 "hfov": 11.8,
 "enabledInCardboard": true,
 "distance": 50,
 "videoVisibleOnStop": false,
 "data": {
  "label": "Video"
 },
 "video": {
  "width": 1280,
  "mp4Url": "media/video_1F95B26B_3253_33A8_41B3_C65CADDDBB27.mp4",
  "class": "VideoResource",
  "height": 720
 }
},
{
 "rotationX": -12.38,
 "blending": 0.01,
 "id": "overlay_0E2DCFD0_325D_F0F8_41C0_A2E1781A2779",
 "class": "VideoPanoramaOverlay",
 "roll": 12.45,
 "loop": true,
 "image": {
  "levels": [
   {
    "url": "media/overlay_0E2DCFD0_325D_F0F8_41C0_A2E1781A2779_t.jpg",
    "width": 1280,
    "class": "ImageResourceLevel",
    "height": 720
   }
  ],
  "class": "ImageResource"
 },
 "pitch": 2.41,
 "useHandCursor": true,
 "yaw": 10.83,
 "autoplay": true,
 "vfov": 6.74,
 "rotationY": -79.16,
 "hfov": 13.06,
 "enabledInCardboard": true,
 "distance": 50,
 "videoVisibleOnStop": false,
 "data": {
  "label": "Video"
 },
 "video": {
  "width": 1280,
  "mp4Url": "media/video_1F95B26B_3253_33A8_41B3_C65CADDDBB27.mp4",
  "class": "VideoResource",
  "height": 720
 }
},
{
 "useHandCursor": true,
 "maps": [
  {
   "image": {
    "levels": [
     {
      "url": "media/panorama_3BFCEEE9_31B5_2798_4130_2F382382AC8E_0_HS_0_0_0_map.gif",
      "width": 28,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ],
    "class": "ImageResource"
   },
   "yaw": -25.28,
   "hfov": 11.22,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -12.65
  }
 ],
 "areas": [
  {
   "click": "this.mainPlayList.set('selectedIndex', 10)",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "image": "this.AnimatedImageResource_10A13C5A_3273_EAB8_419B_6E0B6AB19D91",
   "pitch": -12.65,
   "yaw": -25.28,
   "hfov": 11.22,
   "distance": 100
  }
 ],
 "id": "overlay_24901B5B_31B3_6EB9_41B6_C5D82DB7C01E",
 "data": {
  "label": "Circle Arrow 02a"
 },
 "class": "HotspotPanoramaOverlay"
},
{
 "useHandCursor": true,
 "maps": [
  {
   "image": {
    "levels": [
     {
      "url": "media/panorama_3BFCEEE9_31B5_2798_4130_2F382382AC8E_0_HS_1_0_0_map.gif",
      "width": 28,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ],
    "class": "ImageResource"
   },
   "yaw": -90.09,
   "hfov": 10.63,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -14.91
  }
 ],
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_3BF41E2B_31B5_6699_41B2_3977352C0B36, this.camera_774816FC_3253_10AF_41C1_0DDE324FD7B6); this.mainPlayList.set('selectedIndex', 0)",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "image": "this.AnimatedImageResource_10A1DC5A_3273_EAB8_41C2_597E2E3C6BDC",
   "pitch": -14.91,
   "yaw": -90.09,
   "hfov": 10.63,
   "distance": 100
  }
 ],
 "id": "overlay_243071D4_31B3_1D88_419C_8632D4100E10",
 "data": {
  "label": "Circle Arrow 02a"
 },
 "class": "HotspotPanoramaOverlay"
},
{
 "useHandCursor": true,
 "maps": [
  {
   "image": {
    "levels": [
     {
      "url": "media/panorama_3BFCEEE9_31B5_2798_4130_2F382382AC8E_0_HS_2_0_0_map.gif",
      "width": 28,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ],
    "class": "ImageResource"
   },
   "yaw": -171.99,
   "hfov": 13.25,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -11.27
  }
 ],
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_3BFCBA35_31B5_2E89_41BD_C682E2F42059, this.camera_775CF70C_3253_116F_41B4_2F0FCD139BCD); this.mainPlayList.set('selectedIndex', 8)",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "image": "this.AnimatedImageResource_10A19C5A_3273_EAB8_41C6_B61F5374C39E",
   "pitch": -11.27,
   "yaw": -171.99,
   "hfov": 13.25,
   "distance": 100
  }
 ],
 "id": "overlay_27ADF1C8_324F_1D87_41B1_BF4C08E6D82E",
 "data": {
  "label": "Circle Arrow 02a"
 },
 "class": "HotspotPanoramaOverlay"
},
{
 "rotationX": -8.99,
 "blending": 0.01,
 "id": "overlay_08D3A602_3256_F358_41C8_BDA69812BBEA",
 "class": "VideoPanoramaOverlay",
 "roll": -0.25,
 "loop": true,
 "image": {
  "levels": [
   {
    "url": "media/overlay_08D3A602_3256_F358_41C8_BDA69812BBEA_t.jpg",
    "width": 1280,
    "class": "ImageResourceLevel",
    "height": 720
   }
  ],
  "class": "ImageResource"
 },
 "pitch": 8.48,
 "useHandCursor": true,
 "yaw": -104.03,
 "autoplay": true,
 "vfov": 20.33,
 "rotationY": -13.6,
 "hfov": 35.28,
 "enabledInCardboard": true,
 "distance": 50,
 "videoVisibleOnStop": false,
 "data": {
  "label": "Video"
 },
 "video": {
  "width": 1280,
  "mp4Url": "media/video_1E7538E8_3253_10A8_41AC_7DF9F64E3A20.mp4",
  "class": "VideoResource",
  "height": 720
 }
},
{
 "rotationX": -16.55,
 "blending": 0.01,
 "id": "overlay_0D9CD4E9_3255_30A8_41BA_3B72D9137094",
 "class": "VideoPanoramaOverlay",
 "roll": -4.8,
 "loop": true,
 "image": {
  "levels": [
   {
    "url": "media/overlay_0D9CD4E9_3255_30A8_41BA_3B72D9137094_t.jpg",
    "width": 1280,
    "class": "ImageResourceLevel",
    "height": 720
   }
  ],
  "class": "ImageResource"
 },
 "pitch": 15.55,
 "useHandCursor": true,
 "yaw": 114.54,
 "autoplay": true,
 "vfov": 35.54,
 "rotationY": 24.05,
 "hfov": 59.98,
 "enabledInCardboard": true,
 "distance": 50,
 "videoVisibleOnStop": false,
 "data": {
  "label": "Video"
 },
 "video": {
  "width": 1280,
  "mp4Url": "media/video_1E7538E8_3253_10A8_41AC_7DF9F64E3A20.mp4",
  "class": "VideoResource",
  "height": 720
 }
},
{
 "rotationX": -8.77,
 "blending": 0.01,
 "id": "overlay_08FC9E1A_3255_3368_41C5_49F7EE863123",
 "class": "VideoPanoramaOverlay",
 "roll": 6.24,
 "loop": true,
 "image": {
  "levels": [
   {
    "url": "media/overlay_08FC9E1A_3255_3368_41C5_49F7EE863123_t.jpg",
    "width": 1280,
    "class": "ImageResourceLevel",
    "height": 720
   }
  ],
  "class": "ImageResource"
 },
 "pitch": 5.58,
 "useHandCursor": true,
 "yaw": -152.19,
 "autoplay": true,
 "vfov": 9.71,
 "rotationY": -62.33,
 "hfov": 17.25,
 "enabledInCardboard": true,
 "distance": 50,
 "videoVisibleOnStop": false,
 "data": {
  "label": "Video"
 },
 "video": {
  "width": 1280,
  "mp4Url": "media/video_1F95B26B_3253_33A8_41B3_C65CADDDBB27.mp4",
  "class": "VideoResource",
  "height": 720
 }
},
{
 "rotationX": -13.77,
 "blending": 0.01,
 "id": "overlay_0892EBE3_3253_10D8_41BD_AF2B3594ACE4",
 "class": "VideoPanoramaOverlay",
 "roll": -13.64,
 "loop": true,
 "image": {
  "levels": [
   {
    "url": "media/overlay_0892EBE3_3253_10D8_41BD_AF2B3594ACE4_t.jpg",
    "width": 1280,
    "class": "ImageResourceLevel",
    "height": 720
   }
  ],
  "class": "ImageResource"
 },
 "pitch": 6.03,
 "useHandCursor": true,
 "yaw": 165.44,
 "autoplay": true,
 "vfov": 10.76,
 "rotationY": 73.88,
 "hfov": 19.3,
 "enabledInCardboard": true,
 "distance": 50,
 "videoVisibleOnStop": false,
 "data": {
  "label": "Video"
 },
 "video": {
  "width": 1280,
  "mp4Url": "media/video_1F95B26B_3253_33A8_41B3_C65CADDDBB27.mp4",
  "class": "VideoResource",
  "height": 720
 }
},
{
 "useHandCursor": true,
 "maps": [
  {
   "image": {
    "levels": [
     {
      "url": "media/panorama_3EAE769F_31D7_27B9_41C6_5D8492276D31_1_HS_0_0_0_map.gif",
      "width": 28,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ],
    "class": "ImageResource"
   },
   "yaw": 2.49,
   "hfov": 14.11,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -21.83
  }
 ],
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_3BFC97F1_31B5_6588_4198_B9858A962AA2, this.camera_776AE6CE_3253_10E8_4193_62D2F9721680); this.mainPlayList.set('selectedIndex', 1)",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "image": "this.AnimatedImageResource_254B68AA_31B6_EB9B_41BC_4099AFD0A9EC",
   "pitch": -21.83,
   "yaw": 2.49,
   "hfov": 14.11,
   "distance": 100
  }
 ],
 "id": "overlay_20A14BBA_31CF_6DFB_41C3_7C97B2B6D117",
 "data": {
  "label": "Circle Arrow 02a"
 },
 "class": "HotspotPanoramaOverlay"
},
{
 "useHandCursor": true,
 "maps": [
  {
   "image": {
    "levels": [
     {
      "url": "media/panorama_3EAE769F_31D7_27B9_41C6_5D8492276D31_1_HS_1_0_0_map.gif",
      "width": 28,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ],
    "class": "ImageResource"
   },
   "yaw": -160.71,
   "hfov": 10.31,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -15.89
  }
 ],
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_3BF41E2B_31B5_6699_41B2_3977352C0B36, this.camera_771426C0_3253_10D8_41B1_4F129AB64670); this.mainPlayList.set('selectedIndex', 0)",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "image": "this.AnimatedImageResource_254B48AA_31B6_EB9B_41C6_4DA68FB91F14",
   "pitch": -15.89,
   "yaw": -160.71,
   "hfov": 10.31,
   "distance": 100
  }
 ],
 "id": "overlay_23684E30_31CD_E687_41C4_B01809E44E33",
 "data": {
  "label": "Circle Arrow 02a"
 },
 "class": "HotspotPanoramaOverlay"
},
{
 "useHandCursor": true,
 "maps": [
  {
   "image": {
    "levels": [
     {
      "url": "media/panorama_3EAE769F_31D7_27B9_41C6_5D8492276D31_0_HS_2_0_0_map.gif",
      "width": 17,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ],
    "class": "ImageResource"
   },
   "yaw": -77.93,
   "hfov": 20.67,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -18.18
  }
 ],
 "areas": [
  {
   "click": "this.setComponentVisibility(this.Container_2C8AD214_33D5_1E8F_419B_3848F8412B84, true, 0, null, null, false)",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "items": [
  {
   "yaw": -77.93,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 50,
   "image": {
    "levels": [
     {
      "url": "media/panorama_3EAE769F_31D7_27B9_41C6_5D8492276D31_0_HS_2_0.png",
      "width": 247,
      "class": "ImageResourceLevel",
      "height": 220
     }
    ],
    "class": "ImageResource"
   },
   "pitch": -18.18,
   "hfov": 20.67
  }
 ],
 "id": "overlay_2E341727_327D_2689_41C5_BC48FBA37AD8",
 "data": {
  "label": "Image"
 },
 "class": "HotspotPanoramaOverlay"
},
{
 "useHandCursor": true,
 "maps": [
  {
   "image": {
    "levels": [
     {
      "url": "media/panorama_3EAE769F_31D7_27B9_41C6_5D8492276D31_0_HS_3_0_0_map.gif",
      "width": 17,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ],
    "class": "ImageResource"
   },
   "yaw": -121.39,
   "hfov": 20.92,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -15.92
  }
 ],
 "areas": [
  {
   "click": "this.setComponentVisibility(this.Container_2C8AD214_33D5_1E8F_419B_3848F8412B84, true, 0, null, null, false)",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "items": [
  {
   "yaw": -121.39,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 50,
   "image": {
    "levels": [
     {
      "url": "media/panorama_3EAE769F_31D7_27B9_41C6_5D8492276D31_0_HS_3_0.png",
      "width": 247,
      "class": "ImageResourceLevel",
      "height": 220
     }
    ],
    "class": "ImageResource"
   },
   "pitch": -15.92,
   "hfov": 20.92
  }
 ],
 "id": "overlay_113E26FE_33D5_277B_4197_A3DD2869E306",
 "data": {
  "label": "Image"
 },
 "class": "HotspotPanoramaOverlay"
},
{
 "rotationX": -19.22,
 "blending": 0.01,
 "id": "overlay_0C0FFB43_325F_F1D8_4193_E6A280A38CA4",
 "class": "VideoPanoramaOverlay",
 "roll": -9.78,
 "loop": true,
 "image": {
  "levels": [
   {
    "url": "media/overlay_0C0FFB43_325F_F1D8_4193_E6A280A38CA4_t.jpg",
    "width": 1280,
    "class": "ImageResourceLevel",
    "height": 720
   }
  ],
  "class": "ImageResource"
 },
 "pitch": 16.79,
 "useHandCursor": true,
 "yaw": 121,
 "autoplay": true,
 "vfov": 40.18,
 "rotationY": 30.25,
 "hfov": 67.05,
 "enabledInCardboard": true,
 "distance": 50,
 "videoVisibleOnStop": false,
 "data": {
  "label": "Video"
 },
 "video": {
  "width": 1280,
  "mp4Url": "media/video_1E7538E8_3253_10A8_41AC_7DF9F64E3A20.mp4",
  "class": "VideoResource",
  "height": 720
 }
},
{
 "rotationX": -8.8,
 "blending": 0.01,
 "id": "overlay_77FF7663_325D_13D8_41C5_74D8B4BC3FFE",
 "class": "VideoPanoramaOverlay",
 "roll": 1.94,
 "loop": true,
 "image": {
  "levels": [
   {
    "url": "media/overlay_77FF7663_325D_13D8_41C5_74D8B4BC3FFE_t.jpg",
    "width": 1280,
    "class": "ImageResourceLevel",
    "height": 720
   }
  ],
  "class": "ImageResource"
 },
 "pitch": 7.49,
 "useHandCursor": true,
 "yaw": -104.55,
 "autoplay": true,
 "vfov": 18.31,
 "rotationY": -12.93,
 "hfov": 32.35,
 "enabledInCardboard": true,
 "distance": 50,
 "videoVisibleOnStop": false,
 "data": {
  "label": "Video"
 },
 "video": {
  "width": 1280,
  "mp4Url": "media/video_1E7538E8_3253_10A8_41AC_7DF9F64E3A20.mp4",
  "class": "VideoResource",
  "height": 720
 }
},
{
 "rotationX": -20.16,
 "blending": 0.01,
 "id": "overlay_7260822B_3253_13A8_4199_8F62358C0118",
 "class": "VideoPanoramaOverlay",
 "roll": 19.35,
 "loop": true,
 "image": {
  "levels": [
   {
    "url": "media/overlay_7260822B_3253_13A8_4199_8F62358C0118_t.jpg",
    "width": 1280,
    "class": "ImageResourceLevel",
    "height": 720
   }
  ],
  "class": "ImageResource"
 },
 "pitch": 5.44,
 "useHandCursor": true,
 "yaw": 16.34,
 "autoplay": true,
 "vfov": 14,
 "rotationY": -72.25,
 "hfov": 24.65,
 "enabledInCardboard": true,
 "distance": 50,
 "videoVisibleOnStop": false,
 "data": {
  "label": "Video"
 },
 "video": {
  "width": 1280,
  "mp4Url": "media/video_1F95B26B_3253_33A8_41B3_C65CADDDBB27.mp4",
  "class": "VideoResource",
  "height": 720
 }
},
{
 "rotationX": -4.06,
 "blending": 0.01,
 "id": "overlay_77FF1965_3255_11D9_41BC_237AA571A039",
 "class": "VideoPanoramaOverlay",
 "roll": -4.57,
 "loop": true,
 "image": {
  "levels": [
   {
    "url": "media/overlay_77FF1965_3255_11D9_41BC_237AA571A039_t.jpg",
    "width": 1280,
    "class": "ImageResourceLevel",
    "height": 720
   }
  ],
  "class": "ImageResource"
 },
 "pitch": 5.72,
 "useHandCursor": true,
 "yaw": -37.83,
 "autoplay": true,
 "vfov": 8.97,
 "rotationY": 62.44,
 "hfov": 27.9,
 "enabledInCardboard": true,
 "distance": 50,
 "videoVisibleOnStop": false,
 "data": {
  "label": "Video"
 },
 "video": {
  "width": 1280,
  "mp4Url": "media/video_1F95B26B_3253_33A8_41B3_C65CADDDBB27.mp4",
  "class": "VideoResource",
  "height": 720
 }
},
{
 "useHandCursor": true,
 "maps": [
  {
   "image": {
    "levels": [
     {
      "url": "media/panorama_3BFC8212_31B5_1E88_41C0_947395DE71AB_0_HS_0_0_0_map.gif",
      "width": 28,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ],
    "class": "ImageResource"
   },
   "yaw": -165.83,
   "hfov": 14.72,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -25.21
  }
 ],
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_3BFC7CBA_31B5_6BFB_41B3_E66C40430C60, this.camera_772A0676_3253_13BB_41C8_60030B38FADE); this.mainPlayList.set('selectedIndex', 2)",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "image": "this.AnimatedImageResource_254978A7_31B6_EB89_41C1_B7D785C01B0E",
   "pitch": -25.21,
   "yaw": -165.83,
   "hfov": 14.72,
   "distance": 100
  }
 ],
 "id": "overlay_23B5FF7C_31B5_257F_41B0_DACE63282C24",
 "data": {
  "label": "Circle Arrow 02a"
 },
 "class": "HotspotPanoramaOverlay"
},
{
 "useHandCursor": true,
 "maps": [
  {
   "image": {
    "levels": [
     {
      "url": "media/panorama_3BFC8212_31B5_1E88_41C0_947395DE71AB_0_HS_1_0_0_map.gif",
      "width": 28,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ],
    "class": "ImageResource"
   },
   "yaw": -48.26,
   "hfov": 15.15,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -21.44
  }
 ],
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_3BFC76D6_31B5_278B_41B8_0A5DB9710072, this.camera_70D42666_3253_13D8_41BC_CEDF7D5A1B94); this.mainPlayList.set('selectedIndex', 4)",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "image": "this.AnimatedImageResource_254938A7_31B6_EB89_41B1_221E6471FD0E",
   "pitch": -21.44,
   "yaw": -48.26,
   "hfov": 15.15,
   "distance": 100
  }
 ],
 "id": "overlay_232864D6_31B6_FB88_41AD_7402F9AAD63C",
 "data": {
  "label": "Circle Arrow 02a"
 },
 "class": "HotspotPanoramaOverlay"
},
{
 "useHandCursor": true,
 "maps": [
  {
   "image": {
    "levels": [
     {
      "url": "media/panorama_3BFC8212_31B5_1E88_41C0_947395DE71AB_0_HS_2_0_0_map.gif",
      "width": 17,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ],
    "class": "ImageResource"
   },
   "yaw": -117.62,
   "hfov": 21.36,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -10.9
  }
 ],
 "areas": [
  {
   "click": "this.setComponentVisibility(this.Container_2DCF09C0_33F5_2D87_41A5_4428FE9FED25, true, 0, null, null, false)",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "items": [
  {
   "yaw": -117.62,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 50,
   "image": {
    "levels": [
     {
      "url": "media/panorama_3BFC8212_31B5_1E88_41C0_947395DE71AB_0_HS_2_0.png",
      "width": 247,
      "class": "ImageResourceLevel",
      "height": 220
     }
    ],
    "class": "ImageResource"
   },
   "pitch": -10.9,
   "hfov": 21.36
  }
 ],
 "id": "overlay_15D33274_33D3_FE8F_41B9_F98570C54D08",
 "data": {
  "label": "Image"
 },
 "class": "HotspotPanoramaOverlay"
},
{
 "useHandCursor": true,
 "maps": [
  {
   "image": {
    "levels": [
     {
      "url": "media/panorama_3BFC8212_31B5_1E88_41C0_947395DE71AB_0_HS_3_0_0_map.gif",
      "width": 17,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ],
    "class": "ImageResource"
   },
   "yaw": -76.92,
   "hfov": 21.62,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -6.38
  }
 ],
 "areas": [
  {
   "click": "this.setComponentVisibility(this.Container_12312C9E_33CF_6BBB_41C0_519E8AEA4317, true, 0, null, null, false)",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "items": [
  {
   "yaw": -76.92,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 50,
   "image": {
    "levels": [
     {
      "url": "media/panorama_3BFC8212_31B5_1E88_41C0_947395DE71AB_0_HS_3_0.png",
      "width": 247,
      "class": "ImageResourceLevel",
      "height": 220
     }
    ],
    "class": "ImageResource"
   },
   "pitch": -6.38,
   "hfov": 21.62
  }
 ],
 "id": "overlay_144CA604_33D3_268F_41BD_E0D5F3E58D5C",
 "data": {
  "label": "Image"
 },
 "class": "HotspotPanoramaOverlay"
},
{
 "rotationX": -22.2,
 "blending": 0.01,
 "id": "overlay_03F1E692_3275_7378_41BE_66962669ADC7",
 "class": "VideoPanoramaOverlay",
 "roll": -20.85,
 "loop": true,
 "image": {
  "levels": [
   {
    "url": "media/overlay_03F1E692_3275_7378_41BE_66962669ADC7_t.jpg",
    "width": 1280,
    "class": "ImageResourceLevel",
    "height": 720
   }
  ],
  "class": "ImageResource"
 },
 "pitch": 7.5,
 "useHandCursor": true,
 "yaw": 167.07,
 "autoplay": true,
 "vfov": 13.48,
 "rotationY": 74.86,
 "hfov": 23.29,
 "enabledInCardboard": true,
 "distance": 50,
 "videoVisibleOnStop": false,
 "data": {
  "label": "Video"
 },
 "video": {
  "width": 1280,
  "mp4Url": "media/video_1E7538E8_3253_10A8_41AC_7DF9F64E3A20.mp4",
  "class": "VideoResource",
  "height": 720
 }
},
{
 "rotationX": -6.67,
 "blending": 0.01,
 "id": "overlay_0686E991_3272_F178_41B4_768F6486A3E5",
 "class": "VideoPanoramaOverlay",
 "roll": 4.94,
 "loop": true,
 "image": {
  "levels": [
   {
    "url": "media/overlay_0686E991_3272_F178_41B4_768F6486A3E5_t.jpg",
    "width": 1280,
    "class": "ImageResourceLevel",
    "height": 720
   }
  ],
  "class": "ImageResource"
 },
 "pitch": 5.77,
 "useHandCursor": true,
 "yaw": -143.49,
 "autoplay": true,
 "vfov": 10.76,
 "rotationY": -52.13,
 "hfov": 18.88,
 "enabledInCardboard": true,
 "distance": 50,
 "videoVisibleOnStop": false,
 "data": {
  "label": "Video"
 },
 "video": {
  "width": 1280,
  "mp4Url": "media/video_1E7538E8_3253_10A8_41AC_7DF9F64E3A20.mp4",
  "class": "VideoResource",
  "height": 720
 }
},
{
 "rotationX": -22.15,
 "blending": 0.01,
 "id": "overlay_03E368BA_3273_10A8_41B5_537DDCA322C3",
 "class": "VideoPanoramaOverlay",
 "roll": 9.58,
 "loop": true,
 "image": {
  "levels": [
   {
    "url": "media/overlay_03E368BA_3273_10A8_41B5_537DDCA322C3_t.jpg",
    "width": 1280,
    "class": "ImageResourceLevel",
    "height": 720
   }
  ],
  "class": "ImageResource"
 },
 "pitch": 19.92,
 "useHandCursor": true,
 "yaw": 69.53,
 "autoplay": true,
 "vfov": 47.55,
 "rotationY": -18.9,
 "hfov": 76.69,
 "enabledInCardboard": true,
 "distance": 50,
 "videoVisibleOnStop": false,
 "data": {
  "label": "Video"
 },
 "video": {
  "width": 1280,
  "mp4Url": "media/video_1F95B26B_3253_33A8_41B3_C65CADDDBB27.mp4",
  "class": "VideoResource",
  "height": 720
 }
},
{
 "useHandCursor": true,
 "maps": [
  {
   "image": {
    "levels": [
     {
      "url": "media/panorama_3BFCD072_31B5_3A88_41A4_A904D5741A74_0_HS_0_0_0_map.gif",
      "width": 28,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ],
    "class": "ImageResource"
   },
   "yaw": 10.15,
   "hfov": 12.96,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -22.32
  }
 ],
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_3BFC8571_31B5_3A88_41A3_29EE57876357, this.camera_7774B6EC_3253_10A8_41C5_6E99125D53B8); this.mainPlayList.set('selectedIndex', 7)",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "image": "this.AnimatedImageResource_10A25C59_3273_EAB9_41AD_1CEBEFCBB2F4",
   "pitch": -22.32,
   "yaw": 10.15,
   "hfov": 12.96,
   "distance": 100
  }
 ],
 "id": "overlay_2279943C_31BD_3AFF_41A7_AC59B42C1EB3",
 "data": {
  "label": "Circle Arrow 02a"
 },
 "class": "HotspotPanoramaOverlay"
},
{
 "useHandCursor": true,
 "maps": [
  {
   "image": {
    "levels": [
     {
      "url": "media/panorama_3BFCD072_31B5_3A88_41A4_A904D5741A74_0_HS_1_0_0_map.gif",
      "width": 28,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ],
    "class": "ImageResource"
   },
   "yaw": -173.25,
   "hfov": 12.21,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -25.34
  }
 ],
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_3BF30BB4_31B5_2D8F_41B4_93828EDD7847, this.camera_777E06DD_3253_10E8_41C5_04A29133A6D8); this.mainPlayList.set('selectedIndex', 5)",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "image": "this.AnimatedImageResource_10A20C59_3273_EAB8_41AC_EFE7A56C6D6C",
   "pitch": -25.34,
   "yaw": -173.25,
   "hfov": 12.21,
   "distance": 100
  }
 ],
 "id": "overlay_256BA8CA_31BE_EB98_41C6_978CD7B21D2E",
 "data": {
  "label": "Circle Arrow 02a"
 },
 "class": "HotspotPanoramaOverlay"
},
{
 "useHandCursor": true,
 "maps": [
  {
   "image": {
    "levels": [
     {
      "url": "media/panorama_3BFCD072_31B5_3A88_41A4_A904D5741A74_0_HS_2_0_0_map.gif",
      "width": 17,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ],
    "class": "ImageResource"
   },
   "yaw": -113.35,
   "hfov": 21,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -15.17
  }
 ],
 "areas": [
  {
   "click": "this.setComponentVisibility(this.Container_2C8B371A_33FD_26BB_41C0_8A60605ECE48, true, 0, null, null, false)",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "items": [
  {
   "yaw": -113.35,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 50,
   "image": {
    "levels": [
     {
      "url": "media/panorama_3BFCD072_31B5_3A88_41A4_A904D5741A74_0_HS_2_0.png",
      "width": 247,
      "class": "ImageResourceLevel",
      "height": 220
     }
    ],
    "class": "ImageResource"
   },
   "pitch": -15.17,
   "hfov": 21
  }
 ],
 "id": "overlay_174D371F_33DF_26B9_41B3_864FC3EC691F",
 "data": {
  "label": "Image"
 },
 "class": "HotspotPanoramaOverlay"
},
{
 "useHandCursor": true,
 "maps": [
  {
   "image": {
    "levels": [
     {
      "url": "media/panorama_3BFCD072_31B5_3A88_41A4_A904D5741A74_0_HS_3_0_0_map.gif",
      "width": 17,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ],
    "class": "ImageResource"
   },
   "yaw": -76.17,
   "hfov": 20.64,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -18.43
  }
 ],
 "areas": [
  {
   "click": "this.setComponentVisibility(this.Container_2C8B371A_33FD_26BB_41C0_8A60605ECE48, true, 0, null, null, false)",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "items": [
  {
   "yaw": -76.17,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 50,
   "image": {
    "levels": [
     {
      "url": "media/panorama_3BFCD072_31B5_3A88_41A4_A904D5741A74_0_HS_3_0.png",
      "width": 247,
      "class": "ImageResourceLevel",
      "height": 220
     }
    ],
    "class": "ImageResource"
   },
   "pitch": -18.43,
   "hfov": 20.64
  }
 ],
 "id": "overlay_14B4B9AD_33DF_ED98_41C4_E1AB93A84BA0",
 "data": {
  "label": "Image"
 },
 "class": "HotspotPanoramaOverlay"
},
{
 "rotationX": -16.15,
 "blending": 0.01,
 "id": "overlay_04152953_3277_11F9_4195_72FC3E899961",
 "class": "VideoPanoramaOverlay",
 "roll": -9.84,
 "loop": true,
 "image": {
  "levels": [
   {
    "url": "media/overlay_04152953_3277_11F9_4195_72FC3E899961_t.jpg",
    "width": 1280,
    "class": "ImageResourceLevel",
    "height": 720
   }
  ],
  "class": "ImageResource"
 },
 "pitch": 13.54,
 "useHandCursor": true,
 "yaw": 134.45,
 "autoplay": true,
 "vfov": 28.52,
 "rotationY": 41.58,
 "hfov": 48.68,
 "enabledInCardboard": true,
 "distance": 50,
 "videoVisibleOnStop": false,
 "data": {
  "label": "Video"
 },
 "video": {
  "width": 1280,
  "mp4Url": "media/video_1F95B26B_3253_33A8_41B3_C65CADDDBB27.mp4",
  "class": "VideoResource",
  "height": 720
 }
},
{
 "rotationX": -10.27,
 "blending": 0.01,
 "id": "overlay_0BB9183B_3275_1FA8_419E_246086CE7F52",
 "class": "VideoPanoramaOverlay",
 "roll": 1.87,
 "loop": true,
 "image": {
  "levels": [
   {
    "url": "media/overlay_0BB9183B_3275_1FA8_419E_246086CE7F52_t.jpg",
    "width": 1280,
    "class": "ImageResourceLevel",
    "height": 720
   }
  ],
  "class": "ImageResource"
 },
 "pitch": 8.42,
 "useHandCursor": true,
 "yaw": -118.08,
 "autoplay": true,
 "vfov": 18.25,
 "rotationY": -29.8,
 "hfov": 32.67,
 "enabledInCardboard": true,
 "distance": 50,
 "videoVisibleOnStop": false,
 "data": {
  "label": "Video"
 },
 "video": {
  "width": 1280,
  "mp4Url": "media/video_1F95B26B_3253_33A8_41B3_C65CADDDBB27.mp4",
  "class": "VideoResource",
  "height": 720
 }
},
{
 "rotationX": -16.48,
 "blending": 0.01,
 "id": "overlay_0427D83C_3272_FFAF_41B9_575BCCD6C93A",
 "class": "VideoPanoramaOverlay",
 "roll": 15.73,
 "loop": true,
 "image": {
  "levels": [
   {
    "url": "media/overlay_0427D83C_3272_FFAF_41B9_575BCCD6C93A_t.jpg",
    "width": 1280,
    "class": "ImageResourceLevel",
    "height": 720
   }
  ],
  "class": "ImageResource"
 },
 "pitch": 4.74,
 "useHandCursor": true,
 "yaw": 24,
 "autoplay": true,
 "vfov": 16.46,
 "rotationY": -65.34,
 "hfov": 29.05,
 "enabledInCardboard": true,
 "distance": 50,
 "videoVisibleOnStop": false,
 "data": {
  "label": "Video"
 },
 "video": {
  "width": 1280,
  "mp4Url": "media/video_1E7538E8_3253_10A8_41AC_7DF9F64E3A20.mp4",
  "class": "VideoResource",
  "height": 720
 }
},
{
 "rotationX": -8.52,
 "blending": 0.01,
 "id": "overlay_0ABC9B93_3273_3178_41C5_53551163FFE6",
 "class": "VideoPanoramaOverlay",
 "roll": -7.58,
 "loop": true,
 "image": {
  "levels": [
   {
    "url": "media/overlay_0ABC9B93_3273_3178_41C5_53551163FFE6_t.jpg",
    "width": 1280,
    "class": "ImageResourceLevel",
    "height": 720
   }
  ],
  "class": "ImageResource"
 },
 "pitch": 4.01,
 "useHandCursor": true,
 "yaw": -40.67,
 "autoplay": true,
 "vfov": 13.67,
 "rotationY": 48.19,
 "hfov": 24.88,
 "enabledInCardboard": true,
 "distance": 50,
 "videoVisibleOnStop": false,
 "data": {
  "label": "Video"
 },
 "video": {
  "width": 1280,
  "mp4Url": "media/video_1E7538E8_3253_10A8_41AC_7DF9F64E3A20.mp4",
  "class": "VideoResource",
  "height": 720
 }
},
{
 "useHandCursor": true,
 "maps": [
  {
   "image": {
    "levels": [
     {
      "url": "media/panorama_3BFC76D6_31B5_278B_41B8_0A5DB9710072_0_HS_0_0_0_map.gif",
      "width": 28,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ],
    "class": "ImageResource"
   },
   "yaw": -45.13,
   "hfov": 13.9,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -22.2
  }
 ],
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_3BFC8212_31B5_1E88_41C0_947395DE71AB, this.camera_70F22626_3253_1358_41B6_1EF92A1064DA); this.mainPlayList.set('selectedIndex', 3)",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "image": "this.AnimatedImageResource_10ACDC58_3273_EAB8_41C2_B1B2E9B2417E",
   "pitch": -22.2,
   "yaw": -45.13,
   "hfov": 13.9,
   "distance": 100
  }
 ],
 "id": "overlay_236CA57C_31B5_E57F_41AA_19DF1003EAD5",
 "data": {
  "label": "Circle Arrow 02a"
 },
 "class": "HotspotPanoramaOverlay"
},
{
 "useHandCursor": true,
 "maps": [
  {
   "image": {
    "levels": [
     {
      "url": "media/panorama_3BFC76D6_31B5_278B_41B8_0A5DB9710072_0_HS_1_0_0_map.gif",
      "width": 28,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ],
    "class": "ImageResource"
   },
   "yaw": 45.44,
   "hfov": 12.43,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -20.31
  }
 ],
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_3BF30BB4_31B5_2D8F_41B4_93828EDD7847, this.camera_70CCC636_3253_13B8_41AB_6914048609B9); this.mainPlayList.set('selectedIndex', 5)",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "image": "this.AnimatedImageResource_10AC8C58_3273_EAB8_41B5_D8DC05C43C97",
   "pitch": -20.31,
   "yaw": 45.44,
   "hfov": 12.43,
   "distance": 100
  }
 ],
 "id": "overlay_25E2EBE6_31B5_2D8B_41C3_5BEDCEAE4D79",
 "data": {
  "label": "Circle Arrow 02a"
 },
 "class": "HotspotPanoramaOverlay"
},
{
 "rotationX": -10.07,
 "blending": 0.01,
 "id": "overlay_00E1A293_327F_3379_41C5_1387581DF657",
 "class": "VideoPanoramaOverlay",
 "roll": 5.42,
 "loop": true,
 "image": {
  "levels": [
   {
    "url": "media/overlay_00E1A293_327F_3379_41C5_1387581DF657_t.jpg",
    "width": 1280,
    "class": "ImageResourceLevel",
    "height": 720
   }
  ],
  "class": "ImageResource"
 },
 "pitch": 9.2,
 "useHandCursor": true,
 "yaw": 71.69,
 "autoplay": true,
 "vfov": 24.07,
 "rotationY": -18.93,
 "hfov": 42.52,
 "enabledInCardboard": true,
 "distance": 50,
 "videoVisibleOnStop": false,
 "data": {
  "label": "Video"
 },
 "video": {
  "width": 1280,
  "mp4Url": "media/video_1F95B26B_3253_33A8_41B3_C65CADDDBB27.mp4",
  "class": "VideoResource",
  "height": 720
 }
},
{
 "rotationX": -11.2,
 "blending": 0.01,
 "id": "overlay_00DF2429_327D_37A8_41B0_25759616AC1A",
 "class": "VideoPanoramaOverlay",
 "roll": -5.26,
 "loop": true,
 "image": {
  "levels": [
   {
    "url": "media/overlay_00DF2429_327D_37A8_41B0_25759616AC1A_t.jpg",
    "width": 1280,
    "class": "ImageResourceLevel",
    "height": 720
   }
  ],
  "class": "ImageResource"
 },
 "pitch": 10.59,
 "useHandCursor": true,
 "yaw": -72.21,
 "autoplay": true,
 "vfov": 27.09,
 "rotationY": 16.33,
 "hfov": 47.42,
 "enabledInCardboard": true,
 "distance": 50,
 "videoVisibleOnStop": false,
 "data": {
  "label": "Video"
 },
 "video": {
  "width": 1280,
  "mp4Url": "media/video_1F95B26B_3253_33A8_41B3_C65CADDDBB27.mp4",
  "class": "VideoResource",
  "height": 720
 }
},
{
 "useHandCursor": true,
 "maps": [
  {
   "image": {
    "levels": [
     {
      "url": "media/panorama_3BFC97F1_31B5_6588_4198_B9858A962AA2_0_HS_0_0_0_map.gif",
      "width": 28,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ],
    "class": "ImageResource"
   },
   "yaw": -174,
   "hfov": 13.74,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -18.81
  }
 ],
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_3EAE769F_31D7_27B9_41C6_5D8492276D31, this.camera_7736D692_3253_1378_41BA_8B28E05764BA); this.mainPlayList.set('selectedIndex', 11)",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "image": "this.AnimatedImageResource_10AEAC52_3273_EA88_41AE_4D6CA82153E6",
   "pitch": -18.81,
   "yaw": -174,
   "hfov": 13.74,
   "distance": 100
  }
 ],
 "id": "overlay_3F753A1F_31B5_2EB8_41A9_0B224F165A0B",
 "data": {
  "label": "Circle Arrow 02a"
 },
 "class": "HotspotPanoramaOverlay"
},
{
 "useHandCursor": true,
 "maps": [
  {
   "image": {
    "levels": [
     {
      "url": "media/panorama_3BFC97F1_31B5_6588_4198_B9858A962AA2_0_HS_1_0_0_map.gif",
      "width": 28,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ],
    "class": "ImageResource"
   },
   "yaw": 0.89,
   "hfov": 11.1,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -22.31
  }
 ],
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_3BFC7CBA_31B5_6BFB_41B3_E66C40430C60, this.camera_77213684_3253_1358_41B7_1C62C43D2E9A); this.mainPlayList.set('selectedIndex', 2)",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "image": "this.AnimatedImageResource_10AD5C57_3273_EA88_41C3_FB8831F62C10",
   "pitch": -22.31,
   "yaw": 0.89,
   "hfov": 11.1,
   "distance": 100
  }
 ],
 "id": "overlay_23CBC56E_31B3_1A9B_41A4_4C20732A6D3B",
 "data": {
  "label": "Circle Arrow 02a"
 },
 "class": "HotspotPanoramaOverlay"
},
{
 "useHandCursor": true,
 "maps": [
  {
   "image": {
    "levels": [
     {
      "url": "media/panorama_3BFC97F1_31B5_6588_4198_B9858A962AA2_0_HS_2_0_0_map.gif",
      "width": 17,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ],
    "class": "ImageResource"
   },
   "yaw": -92,
   "hfov": 20.7,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -17.93
  }
 ],
 "areas": [
  {
   "click": "this.setComponentVisibility(this.Container_2C2133EB_33F6_FD99_419B_00D75CD83657, true, 0, null, null, false)",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "items": [
  {
   "yaw": -92,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 50,
   "image": {
    "levels": [
     {
      "url": "media/panorama_3BFC97F1_31B5_6588_4198_B9858A962AA2_0_HS_2_0.png",
      "width": 247,
      "class": "ImageResourceLevel",
      "height": 220
     }
    ],
    "class": "ImageResource"
   },
   "pitch": -17.93,
   "hfov": 20.7
  }
 ],
 "id": "overlay_11AD8AB6_33D5_2F88_41AE_60B909408B98",
 "data": {
  "label": "Image"
 },
 "class": "HotspotPanoramaOverlay"
},
{
 "rotationX": -19.93,
 "blending": 0.01,
 "id": "overlay_1C691374_3255_31B8_41AE_F73EA443741A",
 "class": "VideoPanoramaOverlay",
 "roll": -15.54,
 "loop": true,
 "image": {
  "levels": [
   {
    "url": "media/overlay_1C691374_3255_31B8_41AE_F73EA443741A_t.jpg",
    "width": 1280,
    "class": "ImageResourceLevel",
    "height": 720
   }
  ],
  "class": "ImageResource"
 },
 "pitch": 12.28,
 "useHandCursor": true,
 "yaw": 147.82,
 "autoplay": true,
 "vfov": 25.58,
 "rotationY": 55.37,
 "hfov": 44.14,
 "enabledInCardboard": true,
 "distance": 50,
 "videoVisibleOnStop": false,
 "data": {
  "label": "Video"
 },
 "video": {
  "width": 1280,
  "mp4Url": "media/video_1E7538E8_3253_10A8_41AC_7DF9F64E3A20.mp4",
  "class": "VideoResource",
  "height": 720
 }
},
{
 "rotationX": -8.45,
 "blending": 0.01,
 "id": "overlay_02CBF550_324D_F1F8_41BA_366923ED0866",
 "class": "VideoPanoramaOverlay",
 "roll": 2.39,
 "loop": true,
 "image": {
  "levels": [
   {
    "url": "media/overlay_02CBF550_324D_F1F8_41BA_366923ED0866_t.jpg",
    "width": 1280,
    "class": "ImageResourceLevel",
    "height": 720
   }
  ],
  "class": "ImageResource"
 },
 "pitch": 7.69,
 "useHandCursor": true,
 "yaw": -122.31,
 "autoplay": true,
 "vfov": 16.29,
 "rotationY": -30.42,
 "hfov": 28.13,
 "enabledInCardboard": true,
 "distance": 50,
 "videoVisibleOnStop": false,
 "data": {
  "label": "Video"
 },
 "video": {
  "width": 1280,
  "mp4Url": "media/video_1E7538E8_3253_10A8_41AC_7DF9F64E3A20.mp4",
  "class": "VideoResource",
  "height": 720
 }
},
{
 "rotationX": -8.59,
 "blending": 0.01,
 "id": "overlay_035BA883_324F_3F58_41BF_96801D3E0386",
 "class": "VideoPanoramaOverlay",
 "roll": -6.74,
 "loop": true,
 "image": {
  "levels": [
   {
    "url": "media/overlay_035BA883_324F_3F58_41BF_96801D3E0386_t.jpg",
    "width": 1280,
    "class": "ImageResourceLevel",
    "height": 720
   }
  ],
  "class": "ImageResource"
 },
 "pitch": 4.34,
 "useHandCursor": true,
 "yaw": -47.67,
 "autoplay": true,
 "vfov": 14.39,
 "rotationY": 40.87,
 "hfov": 25.77,
 "enabledInCardboard": true,
 "distance": 50,
 "videoVisibleOnStop": false,
 "data": {
  "label": "Video"
 },
 "video": {
  "width": 1280,
  "mp4Url": "media/video_1F95B26B_3253_33A8_41B3_C65CADDDBB27.mp4",
  "class": "VideoResource",
  "height": 720
 }
},
{
 "rotationX": -18.72,
 "blending": 0.01,
 "id": "overlay_1C71E339_324D_11A8_41C6_DD96684E5761",
 "class": "VideoPanoramaOverlay",
 "roll": 18.16,
 "loop": true,
 "image": {
  "levels": [
   {
    "url": "media/overlay_1C71E339_324D_11A8_41C6_DD96684E5761_t.jpg",
    "width": 1280,
    "class": "ImageResourceLevel",
    "height": 720
   }
  ],
  "class": "ImageResource"
 },
 "pitch": 5.79,
 "useHandCursor": true,
 "yaw": 23.54,
 "autoplay": true,
 "vfov": 18.81,
 "rotationY": -65.15,
 "hfov": 32.82,
 "enabledInCardboard": true,
 "distance": 50,
 "videoVisibleOnStop": false,
 "data": {
  "label": "Video"
 },
 "video": {
  "width": 1280,
  "mp4Url": "media/video_1F95B26B_3253_33A8_41B3_C65CADDDBB27.mp4",
  "class": "VideoResource",
  "height": 720
 }
},
{
 "useHandCursor": true,
 "maps": [
  {
   "image": {
    "levels": [
     {
      "url": "media/panorama_3BFCBA35_31B5_2E89_41BD_C682E2F42059_0_HS_0_0_0_map.gif",
      "width": 28,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ],
    "class": "ImageResource"
   },
   "yaw": -170.73,
   "hfov": 13.64,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -19.94
  }
 ],
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_3BFC8571_31B5_3A88_41A3_29EE57876357, this.camera_70DDA657_3253_13F8_418A_7160CEF51B83); this.mainPlayList.set('selectedIndex', 7)",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "image": "this.AnimatedImageResource_10A2EC5A_3273_EABB_41B8_FAAF8E818255",
   "pitch": -19.94,
   "yaw": -170.73,
   "hfov": 13.64,
   "distance": 100
  }
 ],
 "id": "overlay_2544EB44_31B3_EE8F_41A0_0202071B679A",
 "data": {
  "label": "Circle Arrow 02a"
 },
 "class": "HotspotPanoramaOverlay"
},
{
 "useHandCursor": true,
 "maps": [
  {
   "image": {
    "levels": [
     {
      "url": "media/panorama_3BFCBA35_31B5_2E89_41BD_C682E2F42059_0_HS_1_0_0_map.gif",
      "width": 28,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ],
    "class": "ImageResource"
   },
   "yaw": -2.79,
   "hfov": 14.32,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -20.31
  }
 ],
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_3BFCEEE9_31B5_2798_4130_2F382382AC8E, this.camera_70C6A646_3253_13D8_41C8_BCF5C599C7B6); this.mainPlayList.set('selectedIndex', 9)",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "image": "this.AnimatedImageResource_10A29C5A_3273_EABB_4195_D3A39BB85D8C",
   "pitch": -20.31,
   "yaw": -2.79,
   "hfov": 14.32,
   "distance": 100
  }
 ],
 "id": "overlay_24ECBA36_31B5_2E8B_41C3_E81A1C4BC2C9",
 "data": {
  "label": "Circle Arrow 02a"
 },
 "class": "HotspotPanoramaOverlay"
},
{
 "useHandCursor": true,
 "maps": [
  {
   "image": {
    "levels": [
     {
      "url": "media/panorama_3BFCBA35_31B5_2E89_41BD_C682E2F42059_0_HS_2_0_0_map.gif",
      "width": 17,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ],
    "class": "ImageResource"
   },
   "yaw": -121.39,
   "hfov": 21.1,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -14.16
  }
 ],
 "areas": [
  {
   "click": "this.setComponentVisibility(this.Container_2C8AD214_33D5_1E8F_419B_3848F8412B84, true, 0, null, null, false)",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "items": [
  {
   "yaw": -121.39,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 50,
   "image": {
    "levels": [
     {
      "url": "media/panorama_3BFCBA35_31B5_2E89_41BD_C682E2F42059_0_HS_2_0.png",
      "width": 247,
      "class": "ImageResourceLevel",
      "height": 220
     }
    ],
    "class": "ImageResource"
   },
   "pitch": -14.16,
   "hfov": 21.1
  }
 ],
 "id": "overlay_178B0417_33DF_3A89_41BE_701885FA8ABD",
 "data": {
  "label": "Image"
 },
 "class": "HotspotPanoramaOverlay"
},
{
 "useHandCursor": true,
 "maps": [
  {
   "image": {
    "levels": [
     {
      "url": "media/panorama_3BFCBA35_31B5_2E89_41BD_C682E2F42059_0_HS_3_0_0_map.gif",
      "width": 17,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ],
    "class": "ImageResource"
   },
   "yaw": -72.9,
   "hfov": 20.76,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -17.43
  }
 ],
 "areas": [
  {
   "click": "this.setComponentVisibility(this.Container_2C8AD214_33D5_1E8F_419B_3848F8412B84, true, 0, null, null, false)",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "items": [
  {
   "yaw": -72.9,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 50,
   "image": {
    "levels": [
     {
      "url": "media/panorama_3BFCBA35_31B5_2E89_41BD_C682E2F42059_0_HS_3_0.png",
      "width": 247,
      "class": "ImageResourceLevel",
      "height": 220
     }
    ],
    "class": "ImageResource"
   },
   "pitch": -17.43,
   "hfov": 20.76
  }
 ],
 "id": "overlay_171CE9C0_33DD_2D88_41B9_C93061664D2A",
 "data": {
  "label": "Image"
 },
 "class": "HotspotPanoramaOverlay"
},
{
 "rotationX": -7.59,
 "blending": 0.01,
 "id": "overlay_09D7B4BA_3253_70A8_41B2_BEEDE2AD00EA",
 "class": "VideoPanoramaOverlay",
 "roll": -3.28,
 "loop": true,
 "image": {
  "levels": [
   {
    "url": "media/overlay_09D7B4BA_3253_70A8_41B2_BEEDE2AD00EA_t.jpg",
    "width": 1280,
    "class": "ImageResourceLevel",
    "height": 720
   }
  ],
  "class": "ImageResource"
 },
 "pitch": 7.91,
 "useHandCursor": true,
 "yaw": -79.52,
 "autoplay": true,
 "vfov": 20.38,
 "rotationY": 9.05,
 "hfov": 36.21,
 "enabledInCardboard": true,
 "distance": 50,
 "videoVisibleOnStop": false,
 "data": {
  "label": "Video"
 },
 "video": {
  "width": 1280,
  "mp4Url": "media/video_1E7538E8_3253_10A8_41AC_7DF9F64E3A20.mp4",
  "class": "VideoResource",
  "height": 720
 }
},
{
 "rotationX": -16.5,
 "blending": 0.01,
 "id": "overlay_0C052493_3253_1778_41B6_622216C3992C",
 "class": "VideoPanoramaOverlay",
 "roll": 7.73,
 "loop": true,
 "image": {
  "levels": [
   {
    "url": "media/overlay_0C052493_3253_1778_41B6_622216C3992C_t.jpg",
    "width": 1280,
    "class": "ImageResourceLevel",
    "height": 720
   }
  ],
  "class": "ImageResource"
 },
 "pitch": 14.46,
 "useHandCursor": true,
 "yaw": 68.37,
 "autoplay": true,
 "vfov": 36.14,
 "rotationY": -20.61,
 "hfov": 60.77,
 "enabledInCardboard": true,
 "distance": 50,
 "videoVisibleOnStop": false,
 "data": {
  "label": "Video"
 },
 "video": {
  "width": 1280,
  "mp4Url": "media/video_1E7538E8_3253_10A8_41AC_7DF9F64E3A20.mp4",
  "class": "VideoResource",
  "height": 720
 }
},
{
 "rotationX": -16.65,
 "blending": 0.01,
 "id": "overlay_0896B663_3255_13D9_41C0_A8FD0101A0FB",
 "class": "VideoPanoramaOverlay",
 "roll": -14.87,
 "loop": true,
 "image": {
  "levels": [
   {
    "url": "media/overlay_0896B663_3255_13D9_41C0_A8FD0101A0FB_t.jpg",
    "width": 1280,
    "class": "ImageResourceLevel",
    "height": 720
   }
  ],
  "class": "ImageResource"
 },
 "pitch": 7.14,
 "useHandCursor": true,
 "yaw": 161.33,
 "autoplay": true,
 "vfov": 13.45,
 "rotationY": 69.37,
 "hfov": 24.06,
 "enabledInCardboard": true,
 "distance": 50,
 "videoVisibleOnStop": false,
 "data": {
  "label": "Video"
 },
 "video": {
  "width": 1280,
  "mp4Url": "media/video_1F95B26B_3253_33A8_41B3_C65CADDDBB27.mp4",
  "class": "VideoResource",
  "height": 720
 }
},
{
 "rotationX": -3.02,
 "blending": 0.01,
 "id": "overlay_0F98BE87_3257_1359_418D_8A122238DADA",
 "class": "VideoPanoramaOverlay",
 "roll": 1.56,
 "loop": true,
 "image": {
  "levels": [
   {
    "url": "media/overlay_0F98BE87_3257_1359_418D_8A122238DADA_t.jpg",
    "width": 1280,
    "class": "ImageResourceLevel",
    "height": 720
   }
  ],
  "class": "ImageResource"
 },
 "pitch": 7.35,
 "useHandCursor": true,
 "yaw": -146.32,
 "autoplay": true,
 "vfov": 9.63,
 "rotationY": -67.55,
 "hfov": 28.92,
 "enabledInCardboard": true,
 "distance": 50,
 "videoVisibleOnStop": false,
 "data": {
  "label": "Video"
 },
 "video": {
  "width": 1280,
  "mp4Url": "media/video_1F95B26B_3253_33A8_41B3_C65CADDDBB27.mp4",
  "class": "VideoResource",
  "height": 720
 }
},
{
 "useHandCursor": true,
 "maps": [
  {
   "image": {
    "levels": [
     {
      "url": "media/panorama_3BFC7CBA_31B5_6BFB_41B3_E66C40430C60_0_HS_0_0_0_map.gif",
      "width": 28,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ],
    "class": "ImageResource"
   },
   "yaw": -173.87,
   "hfov": 13.96,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -19.06
  }
 ],
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_3BFC97F1_31B5_6588_4198_B9858A962AA2, this.camera_770A36A1_3253_1358_41C7_5402290C8F99); this.mainPlayList.set('selectedIndex', 1)",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "image": "this.AnimatedImageResource_10ADEC58_3273_EA87_41BA_4B01520E4A61",
   "pitch": -19.06,
   "yaw": -173.87,
   "hfov": 13.96,
   "distance": 100
  }
 ],
 "id": "overlay_205D81D4_31B3_1D8F_41A1_672F64217362",
 "data": {
  "label": "Circle Arrow 02a"
 },
 "class": "HotspotPanoramaOverlay"
},
{
 "useHandCursor": true,
 "maps": [
  {
   "image": {
    "levels": [
     {
      "url": "media/panorama_3BFC7CBA_31B5_6BFB_41B3_E66C40430C60_0_HS_1_0_0_map.gif",
      "width": 28,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ],
    "class": "ImageResource"
   },
   "yaw": 9.64,
   "hfov": 11.93,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -27.98
  }
 ],
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_3BFC8212_31B5_1E88_41C0_947395DE71AB, this.camera_7700C6B0_3253_10B8_41B5_648FFA4EE60E); this.mainPlayList.set('selectedIndex', 3)",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "image": "this.AnimatedImageResource_10AD9C58_3273_EA87_41C4_C93CB18A40C4",
   "pitch": -27.98,
   "yaw": 9.64,
   "hfov": 11.93,
   "distance": 100
  }
 ],
 "id": "overlay_23209C63_31B5_2A89_41B9_A4B6CAC38C41",
 "data": {
  "label": "Circle Arrow 02a"
 },
 "class": "HotspotPanoramaOverlay"
},
{
 "useHandCursor": true,
 "maps": [
  {
   "image": {
    "levels": [
     {
      "url": "media/panorama_3BFC7CBA_31B5_6BFB_41B3_E66C40430C60_0_HS_2_0_0_map.gif",
      "width": 17,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ],
    "class": "ImageResource"
   },
   "yaw": -116.62,
   "hfov": 20.84,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -16.68
  }
 ],
 "areas": [
  {
   "click": "this.setComponentVisibility(this.Container_2C8B371A_33FD_26BB_41C0_8A60605ECE48, true, 0, null, null, false)",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "items": [
  {
   "yaw": -116.62,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 50,
   "image": {
    "levels": [
     {
      "url": "media/panorama_3BFC7CBA_31B5_6BFB_41B3_E66C40430C60_0_HS_2_0.png",
      "width": 247,
      "class": "ImageResourceLevel",
      "height": 220
     }
    ],
    "class": "ImageResource"
   },
   "pitch": -16.68,
   "hfov": 20.84
  }
 ],
 "id": "overlay_11BDB279_33D5_3F79_41C5_3325667F1005",
 "data": {
  "label": "Image"
 },
 "class": "HotspotPanoramaOverlay"
},
{
 "useHandCursor": true,
 "maps": [
  {
   "image": {
    "levels": [
     {
      "url": "media/panorama_3BFC7CBA_31B5_6BFB_41B3_E66C40430C60_0_HS_3_0_0_map.gif",
      "width": 17,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ],
    "class": "ImageResource"
   },
   "yaw": -81.7,
   "hfov": 20.61,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -18.69
  }
 ],
 "areas": [
  {
   "click": "this.setComponentVisibility(this.Container_2C8B371A_33FD_26BB_41C0_8A60605ECE48, true, 0, null, null, false)",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "items": [
  {
   "yaw": -81.7,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 50,
   "image": {
    "levels": [
     {
      "url": "media/panorama_3BFC7CBA_31B5_6BFB_41B3_E66C40430C60_0_HS_3_0.png",
      "width": 247,
      "class": "ImageResourceLevel",
      "height": 220
     }
    ],
    "class": "ImageResource"
   },
   "pitch": -18.69,
   "hfov": 20.61
  }
 ],
 "id": "overlay_169F09F1_33D3_6D89_419C_186A393DEE4E",
 "data": {
  "label": "Image"
 },
 "class": "HotspotPanoramaOverlay"
},
{
 "rotationX": -20.43,
 "blending": 0.01,
 "id": "overlay_1DC02E33_3272_F3B8_41C8_B6699A5FD10C",
 "class": "VideoPanoramaOverlay",
 "roll": -18.14,
 "loop": true,
 "image": {
  "levels": [
   {
    "url": "media/overlay_1DC02E33_3272_F3B8_41C8_B6699A5FD10C_t.jpg",
    "width": 1280,
    "class": "ImageResourceLevel",
    "height": 720
   }
  ],
  "class": "ImageResource"
 },
 "pitch": 8.61,
 "useHandCursor": true,
 "yaw": 160.78,
 "autoplay": true,
 "vfov": 16.65,
 "rotationY": 68.63,
 "hfov": 29.37,
 "enabledInCardboard": true,
 "distance": 50,
 "videoVisibleOnStop": false,
 "data": {
  "label": "Video"
 },
 "video": {
  "width": 1280,
  "mp4Url": "media/video_1E7538E8_3253_10A8_41AC_7DF9F64E3A20.mp4",
  "class": "VideoResource",
  "height": 720
 }
},
{
 "rotationX": -7.67,
 "blending": 0.01,
 "id": "overlay_0137BB4F_3273_31E8_41B8_EECD2103450B",
 "class": "VideoPanoramaOverlay",
 "roll": 4.52,
 "loop": true,
 "image": {
  "levels": [
   {
    "url": "media/overlay_0137BB4F_3273_31E8_41B8_EECD2103450B_t.jpg",
    "width": 1280,
    "class": "ImageResourceLevel",
    "height": 720
   }
  ],
  "class": "ImageResource"
 },
 "pitch": 6.6,
 "useHandCursor": true,
 "yaw": -137.66,
 "autoplay": true,
 "vfov": 12.77,
 "rotationY": -47.58,
 "hfov": 22.85,
 "enabledInCardboard": true,
 "distance": 50,
 "videoVisibleOnStop": false,
 "data": {
  "label": "Video"
 },
 "video": {
  "width": 1280,
  "mp4Url": "media/video_1E7538E8_3253_10A8_41AC_7DF9F64E3A20.mp4",
  "class": "VideoResource",
  "height": 720
 }
},
{
 "rotationX": -20.32,
 "blending": 0.01,
 "id": "overlay_1DC353CB_3275_10E9_41A7_6F44C19B5CB5",
 "class": "VideoPanoramaOverlay",
 "roll": 16.1,
 "loop": true,
 "image": {
  "levels": [
   {
    "url": "media/overlay_1DC353CB_3275_10E9_41A7_6F44C19B5CB5_t.jpg",
    "width": 1280,
    "class": "ImageResourceLevel",
    "height": 720
   }
  ],
  "class": "ImageResource"
 },
 "pitch": 11.07,
 "useHandCursor": true,
 "yaw": 40.95,
 "autoplay": true,
 "vfov": 30.37,
 "rotationY": -47.84,
 "hfov": 52.24,
 "enabledInCardboard": true,
 "distance": 50,
 "videoVisibleOnStop": false,
 "data": {
  "label": "Video"
 },
 "video": {
  "width": 1280,
  "mp4Url": "media/video_1F95B26B_3253_33A8_41B3_C65CADDDBB27.mp4",
  "class": "VideoResource",
  "height": 720
 }
},
{
 "rotationX": -7.84,
 "blending": 0.01,
 "id": "overlay_002BCDDE_3277_10E8_4195_7AE10F7EE25E",
 "class": "VideoPanoramaOverlay",
 "roll": -4.33,
 "loop": true,
 "image": {
  "levels": [
   {
    "url": "media/overlay_002BCDDE_3277_10E8_4195_7AE10F7EE25E_t.jpg",
    "width": 1280,
    "class": "ImageResourceLevel",
    "height": 720
   }
  ],
  "class": "ImageResource"
 },
 "pitch": 6.43,
 "useHandCursor": true,
 "yaw": -66.52,
 "autoplay": true,
 "vfov": 17.18,
 "rotationY": 24.3,
 "hfov": 31.7,
 "enabledInCardboard": true,
 "distance": 50,
 "videoVisibleOnStop": false,
 "data": {
  "label": "Video"
 },
 "video": {
  "width": 1280,
  "mp4Url": "media/video_1F95B26B_3253_33A8_41B3_C65CADDDBB27.mp4",
  "class": "VideoResource",
  "height": 720
 }
},
{
 "useHandCursor": true,
 "maps": [
  {
   "image": {
    "levels": [
     {
      "url": "media/panorama_3BF41E2B_31B5_6699_41B2_3977352C0B36_0_HS_0_0_0_map.gif",
      "width": 28,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ],
    "class": "ImageResource"
   },
   "yaw": -174.16,
   "hfov": 11.77,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -14.81
  }
 ],
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_3E111196_31D7_3D88_41BD_D0B89D1173DE, this.camera_7784474F_3253_11E8_419D_E5356DF522ED); this.mainPlayList.set('selectedIndex', 10)",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "image": "this.AnimatedImageResource_10AF6C51_3273_EA88_41B9_E930AEAD924C",
   "pitch": -14.81,
   "yaw": -174.16,
   "hfov": 11.77,
   "distance": 100
  }
 ],
 "id": "overlay_3C42E7CD_31BD_2599_419C_40A36C524AAB",
 "data": {
  "label": "Circle Arrow 02a"
 },
 "class": "HotspotPanoramaOverlay"
},
{
 "useHandCursor": true,
 "maps": [
  {
   "image": {
    "levels": [
     {
      "url": "media/panorama_3BF41E2B_31B5_6699_41B2_3977352C0B36_0_HS_1_0_0_map.gif",
      "width": 28,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ],
    "class": "ImageResource"
   },
   "yaw": 27.41,
   "hfov": 10.73,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -14.88
  }
 ],
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_3EAE769F_31D7_27B9_41C6_5D8492276D31, this.camera_77B3573D_3253_11A8_41B1_8FFC192BAD76); this.mainPlayList.set('selectedIndex', 11)",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "image": "this.AnimatedImageResource_10AE5C52_3273_EA8B_41B7_DBAACCF6D5DE",
   "pitch": -14.88,
   "yaw": 27.41,
   "hfov": 10.73,
   "distance": 100
  }
 ],
 "id": "overlay_3F5CEB5F_31B2_EEB8_41B7_34009A138D92",
 "data": {
  "label": "Circle Arrow 02a"
 },
 "class": "HotspotPanoramaOverlay"
},
{
 "useHandCursor": true,
 "maps": [
  {
   "image": {
    "levels": [
     {
      "url": "media/panorama_3BF41E2B_31B5_6699_41B2_3977352C0B36_0_HS_2_0_0_map.gif",
      "width": 28,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ],
    "class": "ImageResource"
   },
   "yaw": -75.79,
   "hfov": 10.47,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -17.22
  }
 ],
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_3BFCEEE9_31B5_2798_4130_2F382382AC8E, this.camera_7797F760_3253_11D7_41C2_7D93CB8AD7C4); this.mainPlayList.set('selectedIndex', 9)",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "image": "this.AnimatedImageResource_10AE0C52_3273_EA8B_41B5_90C7F34E240E",
   "pitch": -17.22,
   "yaw": -75.79,
   "hfov": 10.47,
   "distance": 100
  }
 ],
 "id": "overlay_3E2A12AB_31B5_1F99_41AE_6086E5F675AE",
 "data": {
  "label": "Circle Arrow 02a"
 },
 "class": "HotspotPanoramaOverlay"
},
{
 "rotationX": -9.44,
 "blending": 0.01,
 "id": "overlay_1FC9652E_3253_31AB_41B3_142840ABFCD6",
 "class": "VideoPanoramaOverlay",
 "roll": -5.26,
 "loop": true,
 "image": {
  "levels": [
   {
    "url": "media/overlay_1FC9652E_3253_31AB_41B3_142840ABFCD6_t.jpg",
    "width": 1280,
    "class": "ImageResourceLevel",
    "height": 720
   }
  ],
  "class": "ImageResource"
 },
 "pitch": 7.59,
 "useHandCursor": true,
 "yaw": -67.22,
 "autoplay": true,
 "vfov": 20.24,
 "rotationY": 21.86,
 "hfov": 36.59,
 "enabledInCardboard": true,
 "distance": 50,
 "videoVisibleOnStop": false,
 "data": {
  "label": "Video"
 },
 "video": {
  "width": 1280,
  "mp4Url": "media/video_1E7538E8_3253_10A8_41AC_7DF9F64E3A20.mp4",
  "class": "VideoResource",
  "height": 720
 }
},
{
 "rotationX": -10.06,
 "blending": 0.01,
 "id": "overlay_1E39E2B9_3253_30A8_41A0_AD619178A0CA",
 "class": "VideoPanoramaOverlay",
 "roll": -9.73,
 "loop": true,
 "image": {
  "levels": [
   {
    "url": "media/overlay_1E39E2B9_3253_30A8_41A0_AD619178A0CA_t.jpg",
    "width": 1280,
    "class": "ImageResourceLevel",
    "height": 720
   }
  ],
  "class": "ImageResource"
 },
 "pitch": 1.83,
 "useHandCursor": true,
 "yaw": -23.56,
 "autoplay": true,
 "vfov": 9.2,
 "rotationY": 66.02,
 "hfov": 16.82,
 "enabledInCardboard": true,
 "distance": 50,
 "videoVisibleOnStop": false,
 "data": {
  "label": "Video"
 },
 "video": {
  "width": 1280,
  "mp4Url": "media/video_1F95B26B_3253_33A8_41B3_C65CADDDBB27.mp4",
  "class": "VideoResource",
  "height": 720
 }
},
{
 "rotationX": -12.28,
 "blending": 0.01,
 "id": "overlay_07DFFB41_3257_11D9_41AA_6F549B3D328E",
 "class": "VideoPanoramaOverlay",
 "roll": 13.45,
 "loop": true,
 "image": {
  "levels": [
   {
    "url": "media/overlay_07DFFB41_3257_11D9_41AA_6F549B3D328E_t.jpg",
    "width": 1280,
    "class": "ImageResourceLevel",
    "height": 720
   }
  ],
  "class": "ImageResource"
 },
 "pitch": 1.77,
 "useHandCursor": true,
 "yaw": 16.58,
 "autoplay": true,
 "vfov": 9.44,
 "rotationY": -74.14,
 "hfov": 17.99,
 "enabledInCardboard": true,
 "distance": 50,
 "videoVisibleOnStop": false,
 "data": {
  "label": "Video"
 },
 "video": {
  "width": 1280,
  "mp4Url": "media/video_1F95B26B_3253_33A8_41B3_C65CADDDBB27.mp4",
  "class": "VideoResource",
  "height": 720
 }
},
{
 "rotationX": -15.13,
 "blending": 0.01,
 "id": "overlay_0200E089_3257_0F68_41B8_60614382F269",
 "class": "VideoPanoramaOverlay",
 "roll": 9.5,
 "loop": true,
 "image": {
  "levels": [
   {
    "url": "media/overlay_0200E089_3257_0F68_41B8_60614382F269_t.jpg",
    "width": 1280,
    "class": "ImageResourceLevel",
    "height": 720
   }
  ],
  "class": "ImageResource"
 },
 "pitch": 10.51,
 "useHandCursor": true,
 "yaw": 56.4,
 "autoplay": true,
 "vfov": 28.04,
 "rotationY": -31.67,
 "hfov": 48.01,
 "enabledInCardboard": true,
 "distance": 50,
 "videoVisibleOnStop": false,
 "data": {
  "label": "Video"
 },
 "video": {
  "width": 1280,
  "mp4Url": "media/video_1E7538E8_3253_10A8_41AC_7DF9F64E3A20.mp4",
  "class": "VideoResource",
  "height": 720
 }
},
{
 "useHandCursor": true,
 "maps": [
  {
   "image": {
    "levels": [
     {
      "url": "media/panorama_3BFC8571_31B5_3A88_41A3_29EE57876357_0_HS_0_0_0_map.gif",
      "width": 28,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ],
    "class": "ImageResource"
   },
   "yaw": -174.63,
   "hfov": 13.38,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -20.31
  }
 ],
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_3BFCD072_31B5_3A88_41A4_A904D5741A74, this.camera_7750D71D_3253_1168_41AA_4B51AE7A6CDC); this.mainPlayList.set('selectedIndex', 6)",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "image": "this.AnimatedImageResource_10A2BC59_3273_EAB8_41B8_FAC93CA45178",
   "pitch": -20.31,
   "yaw": -174.63,
   "hfov": 13.38,
   "distance": 100
  }
 ],
 "id": "overlay_25CF20F5_31BF_1B88_41AB_5C96082AF398",
 "data": {
  "label": "Circle Arrow 02a"
 },
 "class": "HotspotPanoramaOverlay"
},
{
 "useHandCursor": true,
 "maps": [
  {
   "image": {
    "levels": [
     {
      "url": "media/panorama_3BFC8571_31B5_3A88_41A3_29EE57876357_0_HS_1_0_0_map.gif",
      "width": 28,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ],
    "class": "ImageResource"
   },
   "yaw": 9.9,
   "hfov": 13.13,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -25.21
  }
 ],
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_3BFCBA35_31B5_2E89_41BD_C682E2F42059, this.camera_77A1D72D_3253_11A8_41C3_30EED5AFFC12); this.mainPlayList.set('selectedIndex', 8)",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "image": "this.AnimatedImageResource_10A23C5A_3273_EABB_4188_0DBF09ABFD44",
   "pitch": -25.21,
   "yaw": 9.9,
   "hfov": 13.13,
   "distance": 100
  }
 ],
 "id": "overlay_24CE7B2D_31BD_2E99_41C7_FE624E64B3A8",
 "data": {
  "label": "Circle Arrow 02a"
 },
 "class": "HotspotPanoramaOverlay"
},
{
 "useHandCursor": true,
 "maps": [
  {
   "image": {
    "levels": [
     {
      "url": "media/panorama_3BFC8571_31B5_3A88_41A3_29EE57876357_0_HS_2_0_0_map.gif",
      "width": 17,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ],
    "class": "ImageResource"
   },
   "yaw": -102.8,
   "hfov": 20.87,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -16.42
  }
 ],
 "areas": [
  {
   "click": "this.setComponentVisibility(this.Container_2C2133EB_33F6_FD99_419B_00D75CD83657, true, 0, null, null, false)",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "items": [
  {
   "yaw": -102.8,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 50,
   "image": {
    "levels": [
     {
      "url": "media/panorama_3BFC8571_31B5_3A88_41A3_29EE57876357_0_HS_2_0.png",
      "width": 247,
      "class": "ImageResourceLevel",
      "height": 220
     }
    ],
    "class": "ImageResource"
   },
   "pitch": -16.42,
   "hfov": 20.87
  }
 ],
 "id": "overlay_1794A075_33DF_3A89_41B8_927B41E28C2B",
 "data": {
  "label": "Image"
 },
 "class": "HotspotPanoramaOverlay"
},
{
 "rotationX": -8.52,
 "blending": 0.01,
 "id": "overlay_0A376BBB_324D_70A8_41C6_B5F1917CE2CC",
 "class": "VideoPanoramaOverlay",
 "roll": -5.95,
 "loop": true,
 "image": {
  "levels": [
   {
    "url": "media/overlay_0A376BBB_324D_70A8_41C6_B5F1917CE2CC_t.jpg",
    "width": 1280,
    "class": "ImageResourceLevel",
    "height": 720
   }
  ],
  "class": "ImageResource"
 },
 "pitch": 6,
 "useHandCursor": true,
 "yaw": -57.4,
 "autoplay": true,
 "vfov": 17.83,
 "rotationY": 29.97,
 "hfov": 30.88,
 "enabledInCardboard": true,
 "distance": 50,
 "videoVisibleOnStop": false,
 "data": {
  "label": "Video"
 },
 "video": {
  "width": 1280,
  "mp4Url": "media/video_1E7538E8_3253_10A8_41AC_7DF9F64E3A20.mp4",
  "class": "VideoResource",
  "height": 720
 }
},
{
 "rotationX": -16.52,
 "blending": 0.01,
 "id": "overlay_08D3C795_324F_1179_41B3_1FAA968E515F",
 "class": "VideoPanoramaOverlay",
 "roll": 14.03,
 "loop": true,
 "image": {
  "levels": [
   {
    "url": "media/overlay_08D3C795_324F_1179_41B3_1FAA968E515F_t.jpg",
    "width": 1280,
    "class": "ImageResourceLevel",
    "height": 720
   }
  ],
  "class": "ImageResource"
 },
 "pitch": 8.43,
 "useHandCursor": true,
 "yaw": 38.33,
 "autoplay": true,
 "vfov": 24.91,
 "rotationY": -49.86,
 "hfov": 42.56,
 "enabledInCardboard": true,
 "distance": 50,
 "videoVisibleOnStop": false,
 "data": {
  "label": "Video"
 },
 "video": {
  "width": 1280,
  "mp4Url": "media/video_1E7538E8_3253_10A8_41AC_7DF9F64E3A20.mp4",
  "class": "VideoResource",
  "height": 720
 }
},
{
 "rotationX": -9.56,
 "blending": 0.01,
 "id": "overlay_0BDB22D3_324F_70F8_41C9_1BDE8499A570",
 "class": "VideoPanoramaOverlay",
 "roll": 4.78,
 "loop": true,
 "image": {
  "levels": [
   {
    "url": "media/overlay_0BDB22D3_324F_70F8_41C9_1BDE8499A570_t.jpg",
    "width": 1280,
    "class": "ImageResourceLevel",
    "height": 720
   }
  ],
  "class": "ImageResource"
 },
 "pitch": 7.08,
 "useHandCursor": true,
 "yaw": -135.74,
 "autoplay": true,
 "vfov": 14.61,
 "rotationY": -42.34,
 "hfov": 24.31,
 "enabledInCardboard": true,
 "distance": 50,
 "videoVisibleOnStop": false,
 "data": {
  "label": "Video"
 },
 "video": {
  "width": 1280,
  "mp4Url": "media/video_1F95B26B_3253_33A8_41B3_C65CADDDBB27.mp4",
  "class": "VideoResource",
  "height": 720
 }
},
{
 "rotationX": -15.31,
 "blending": 0.01,
 "id": "overlay_0A60B5BD_324D_10A9_41C1_DF401B8BB4A9",
 "class": "VideoPanoramaOverlay",
 "roll": -12.85,
 "loop": true,
 "image": {
  "levels": [
   {
    "url": "media/overlay_0A60B5BD_324D_10A9_41C1_DF401B8BB4A9_t.jpg",
    "width": 1280,
    "class": "ImageResourceLevel",
    "height": 720
   }
  ],
  "class": "ImageResource"
 },
 "pitch": 9.22,
 "useHandCursor": true,
 "yaw": 153.66,
 "autoplay": true,
 "vfov": 18.48,
 "rotationY": 62.26,
 "hfov": 32.89,
 "enabledInCardboard": true,
 "distance": 50,
 "videoVisibleOnStop": false,
 "data": {
  "label": "Video"
 },
 "video": {
  "width": 1280,
  "mp4Url": "media/video_1F95B26B_3253_33A8_41B3_C65CADDDBB27.mp4",
  "class": "VideoResource",
  "height": 720
 }
},
{
 "id": "WebFrame_2CF90E2B_33D3_6699_41BC_9DCABF9922A2",
 "left": "0%",
 "width": "100%",
 "backgroundOpacity": 1,
 "borderRadius": 0,
 "insetBorder": false,
 "url": "https://www.konkaglobal.com/VRscene/LaptopL131.html",
 "backgroundColorRatios": [
  0
 ],
 "propagateClick": false,
 "minHeight": 1,
 "top": "0%",
 "paddingRight": 0,
 "bottom": "0%",
 "backgroundColor": [
  "#FFFFFF"
 ],
 "minWidth": 1,
 "borderSize": 0,
 "class": "WebFrame",
 "paddingTop": 0,
 "backgroundColorDirection": "vertical",
 "paddingBottom": 0,
 "scrollEnabled": true,
 "paddingLeft": 0,
 "data": {
  "name": "WebFrame31833"
 },
 "shadow": false
},
{
 "horizontalAlign": "center",
 "maxWidth": 512,
 "id": "IconButton_2C847324_33D5_7E8F_41B4_87A2CA0852C9",
 "backgroundOpacity": 0,
 "maxHeight": 512,
 "right": "1%",
 "width": 30,
 "borderRadius": 0,
 "minHeight": 1,
 "propagateClick": false,
 "top": "1.5%",
 "verticalAlign": "middle",
 "paddingRight": 0,
 "height": 30,
 "minWidth": 1,
 "mode": "push",
 "class": "IconButton",
 "paddingTop": 0,
 "paddingBottom": 0,
 "click": "this.setComponentVisibility(this.Container_2C8AD214_33D5_1E8F_419B_3848F8412B84, false, 0, null, null, false)",
 "borderSize": 0,
 "paddingLeft": 0,
 "iconURL": "skin/IconButton_2C847324_33D5_7E8F_41B4_87A2CA0852C9.png",
 "transparencyActive": false,
 "shadow": false,
 "data": {
  "name": "IconButton34416"
 },
 "cursor": "hand"
},
{
 "id": "WebFrame_2DB3E324_33F3_FE8F_4199_8E2625C44886",
 "left": "0%",
 "width": "100%",
 "backgroundOpacity": 1,
 "borderRadius": 0,
 "insetBorder": false,
 "url": "https://electromart.com.bd/product-category/konka/smart-led-tv/",
 "backgroundColorRatios": [
  0
 ],
 "propagateClick": false,
 "minHeight": 1,
 "top": "0%",
 "paddingRight": 0,
 "bottom": "0%",
 "backgroundColor": [
  "#FFFFFF"
 ],
 "minWidth": 1,
 "borderSize": 0,
 "class": "WebFrame",
 "paddingTop": 0,
 "backgroundColorDirection": "vertical",
 "paddingBottom": 0,
 "scrollEnabled": true,
 "paddingLeft": 0,
 "data": {
  "name": "WebFrame31833"
 },
 "shadow": false
},
{
 "horizontalAlign": "center",
 "maxWidth": 512,
 "id": "IconButton_2DF0A5D8_33F3_6587_41C4_CA141B3372B9",
 "backgroundOpacity": 0,
 "maxHeight": 512,
 "right": "1%",
 "width": 30,
 "borderRadius": 0,
 "minHeight": 1,
 "propagateClick": false,
 "top": "1.5%",
 "verticalAlign": "middle",
 "paddingRight": 0,
 "height": 30,
 "minWidth": 1,
 "mode": "push",
 "class": "IconButton",
 "paddingTop": 0,
 "paddingBottom": 0,
 "click": "this.setComponentVisibility(this.Container_2C2133EB_33F6_FD99_419B_00D75CD83657, false, 0, null, null, false)",
 "borderSize": 0,
 "paddingLeft": 0,
 "iconURL": "skin/IconButton_2DF0A5D8_33F3_6587_41C4_CA141B3372B9.png",
 "transparencyActive": false,
 "shadow": false,
 "data": {
  "name": "IconButton34416"
 },
 "cursor": "hand"
},
{
 "id": "WebFrame_2D174B5C_33F3_2EB8_41C3_7EFBE6827915",
 "left": "0%",
 "width": "100%",
 "backgroundOpacity": 1,
 "borderRadius": 0,
 "insetBorder": false,
 "url": "https://electromart.com.bd/product/konka-microwave-oven-kd90n30espr111-h3-with-con-grill-30-liter-copy/",
 "backgroundColorRatios": [
  0
 ],
 "propagateClick": false,
 "minHeight": 1,
 "top": "0%",
 "paddingRight": 0,
 "bottom": "0%",
 "backgroundColor": [
  "#FFFFFF"
 ],
 "minWidth": 1,
 "borderSize": 0,
 "class": "WebFrame",
 "paddingTop": 0,
 "backgroundColorDirection": "vertical",
 "paddingBottom": 0,
 "scrollEnabled": true,
 "paddingLeft": 0,
 "data": {
  "name": "WebFrame31833"
 },
 "shadow": false
},
{
 "horizontalAlign": "center",
 "maxWidth": 512,
 "id": "IconButton_2DD748F9_33F3_EB78_41C8_13C03D54AA2C",
 "backgroundOpacity": 0,
 "maxHeight": 512,
 "right": "1%",
 "width": 30,
 "borderRadius": 0,
 "minHeight": 1,
 "propagateClick": false,
 "top": "1.5%",
 "verticalAlign": "middle",
 "paddingRight": 0,
 "height": 30,
 "minWidth": 1,
 "mode": "push",
 "class": "IconButton",
 "paddingTop": 0,
 "paddingBottom": 0,
 "click": "this.setComponentVisibility(this.Container_2C8B371A_33FD_26BB_41C0_8A60605ECE48, false, 0, null, null, false)",
 "borderSize": 0,
 "paddingLeft": 0,
 "iconURL": "skin/IconButton_2DD748F9_33F3_EB78_41C8_13C03D54AA2C.png",
 "transparencyActive": false,
 "shadow": false,
 "data": {
  "name": "IconButton34416"
 },
 "cursor": "hand"
},
{
 "id": "WebFrame_13FBBB3F_33F3_2EF9_41B2_13AC96536A93",
 "left": "0%",
 "width": "100%",
 "backgroundOpacity": 1,
 "borderRadius": 0,
 "insetBorder": false,
 "url": "https://electromart.com.bd/product-category/washing-machine/",
 "backgroundColorRatios": [
  0
 ],
 "propagateClick": false,
 "minHeight": 1,
 "top": "0%",
 "paddingRight": 0,
 "bottom": "0%",
 "backgroundColor": [
  "#FFFFFF"
 ],
 "minWidth": 1,
 "borderSize": 0,
 "class": "WebFrame",
 "paddingTop": 0,
 "backgroundColorDirection": "vertical",
 "paddingBottom": 0,
 "scrollEnabled": true,
 "paddingLeft": 0,
 "data": {
  "name": "WebFrame31833"
 },
 "shadow": false
},
{
 "horizontalAlign": "center",
 "maxWidth": 512,
 "id": "IconButton_13B5F0BB_33F3_1BF9_41AB_C760EEA1C7C5",
 "backgroundOpacity": 0,
 "maxHeight": 512,
 "right": "1%",
 "width": 30,
 "borderRadius": 0,
 "minHeight": 1,
 "propagateClick": false,
 "top": "1.5%",
 "verticalAlign": "middle",
 "paddingRight": 0,
 "height": 30,
 "minWidth": 1,
 "mode": "push",
 "class": "IconButton",
 "paddingTop": 0,
 "paddingBottom": 0,
 "click": "this.setComponentVisibility(this.Container_2DCF09C0_33F5_2D87_41A5_4428FE9FED25, false, 0, null, null, false)",
 "borderSize": 0,
 "paddingLeft": 0,
 "iconURL": "skin/IconButton_13B5F0BB_33F3_1BF9_41AB_C760EEA1C7C5.png",
 "transparencyActive": false,
 "shadow": false,
 "data": {
  "name": "IconButton34416"
 },
 "cursor": "hand"
},
{
 "id": "WebFrame_134C9898_33CD_EBB8_41C6_E9B2F8CD7B32",
 "left": "0%",
 "width": "100%",
 "backgroundOpacity": 1,
 "borderRadius": 0,
 "insetBorder": false,
 "url": "https://electromart.com.bd/product-category/refrigeratorfreezer/konka-refrigerator/",
 "backgroundColorRatios": [
  0
 ],
 "propagateClick": false,
 "minHeight": 1,
 "top": "0%",
 "paddingRight": 0,
 "bottom": "0%",
 "backgroundColor": [
  "#FFFFFF"
 ],
 "minWidth": 1,
 "borderSize": 0,
 "class": "WebFrame",
 "paddingTop": 0,
 "backgroundColorDirection": "vertical",
 "paddingBottom": 0,
 "scrollEnabled": true,
 "paddingLeft": 0,
 "data": {
  "name": "WebFrame31833"
 },
 "shadow": false
},
{
 "horizontalAlign": "center",
 "maxWidth": 512,
 "id": "IconButton_128389BB_33CD_EDF9_41C5_2210A27D59EF",
 "backgroundOpacity": 0,
 "maxHeight": 512,
 "right": "1%",
 "width": 30,
 "borderRadius": 0,
 "minHeight": 1,
 "propagateClick": false,
 "top": "1.5%",
 "verticalAlign": "middle",
 "paddingRight": 0,
 "height": 30,
 "minWidth": 1,
 "mode": "push",
 "class": "IconButton",
 "paddingTop": 0,
 "paddingBottom": 0,
 "click": "this.setComponentVisibility(this.Container_12312C9E_33CF_6BBB_41C0_519E8AEA4317, false, 0, null, null, false)",
 "borderSize": 0,
 "paddingLeft": 0,
 "iconURL": "skin/IconButton_128389BB_33CD_EDF9_41C5_2210A27D59EF.png",
 "transparencyActive": false,
 "shadow": false,
 "data": {
  "name": "IconButton34416"
 },
 "cursor": "hand"
},
{
 "colCount": 4,
 "frameCount": 24,
 "frameDuration": 41,
 "levels": [
  {
   "url": "media/panorama_3BF30BB4_31B5_2D8F_41B4_93828EDD7847_0_HS_0_0.png",
   "width": 1080,
   "class": "ImageResourceLevel",
   "height": 900
  }
 ],
 "id": "AnimatedImageResource_10A34C58_3273_EAB8_41B0_4231B8563952",
 "rowCount": 6,
 "class": "AnimatedImageResource"
},
{
 "colCount": 4,
 "frameCount": 24,
 "frameDuration": 41,
 "levels": [
  {
   "url": "media/panorama_3BF30BB4_31B5_2D8F_41B4_93828EDD7847_0_HS_1_0.png",
   "width": 1080,
   "class": "ImageResourceLevel",
   "height": 900
  }
 ],
 "id": "AnimatedImageResource_10A3DC59_3273_EAB9_41C2_2D7FAC88B5CD",
 "rowCount": 6,
 "class": "AnimatedImageResource"
},
{
 "colCount": 4,
 "frameCount": 24,
 "frameDuration": 41,
 "levels": [
  {
   "url": "media/panorama_3E111196_31D7_3D88_41BD_D0B89D1173DE_0_HS_0_0.png",
   "width": 1080,
   "class": "ImageResourceLevel",
   "height": 900
  }
 ],
 "id": "AnimatedImageResource_10A04C5B_3273_EAB9_41C8_43F5E95B608B",
 "rowCount": 6,
 "class": "AnimatedImageResource"
},
{
 "colCount": 4,
 "frameCount": 24,
 "frameDuration": 41,
 "levels": [
  {
   "url": "media/panorama_3BFCEEE9_31B5_2798_4130_2F382382AC8E_0_HS_0_0.png",
   "width": 1080,
   "class": "ImageResourceLevel",
   "height": 900
  }
 ],
 "id": "AnimatedImageResource_10A13C5A_3273_EAB8_419B_6E0B6AB19D91",
 "rowCount": 6,
 "class": "AnimatedImageResource"
},
{
 "colCount": 4,
 "frameCount": 24,
 "frameDuration": 41,
 "levels": [
  {
   "url": "media/panorama_3BFCEEE9_31B5_2798_4130_2F382382AC8E_0_HS_1_0.png",
   "width": 1080,
   "class": "ImageResourceLevel",
   "height": 900
  }
 ],
 "id": "AnimatedImageResource_10A1DC5A_3273_EAB8_41C2_597E2E3C6BDC",
 "rowCount": 6,
 "class": "AnimatedImageResource"
},
{
 "colCount": 4,
 "frameCount": 24,
 "frameDuration": 41,
 "levels": [
  {
   "url": "media/panorama_3BFCEEE9_31B5_2798_4130_2F382382AC8E_0_HS_2_0.png",
   "width": 1080,
   "class": "ImageResourceLevel",
   "height": 900
  }
 ],
 "id": "AnimatedImageResource_10A19C5A_3273_EAB8_41C6_B61F5374C39E",
 "rowCount": 6,
 "class": "AnimatedImageResource"
},
{
 "colCount": 4,
 "frameCount": 24,
 "frameDuration": 41,
 "levels": [
  {
   "url": "media/panorama_3EAE769F_31D7_27B9_41C6_5D8492276D31_1_HS_0_0.png",
   "width": 1080,
   "class": "ImageResourceLevel",
   "height": 900
  }
 ],
 "id": "AnimatedImageResource_254B68AA_31B6_EB9B_41BC_4099AFD0A9EC",
 "rowCount": 6,
 "class": "AnimatedImageResource"
},
{
 "colCount": 4,
 "frameCount": 24,
 "frameDuration": 41,
 "levels": [
  {
   "url": "media/panorama_3EAE769F_31D7_27B9_41C6_5D8492276D31_1_HS_1_0.png",
   "width": 1080,
   "class": "ImageResourceLevel",
   "height": 900
  }
 ],
 "id": "AnimatedImageResource_254B48AA_31B6_EB9B_41C6_4DA68FB91F14",
 "rowCount": 6,
 "class": "AnimatedImageResource"
},
{
 "colCount": 4,
 "frameCount": 24,
 "frameDuration": 41,
 "levels": [
  {
   "url": "media/panorama_3BFC8212_31B5_1E88_41C0_947395DE71AB_0_HS_0_0.png",
   "width": 1080,
   "class": "ImageResourceLevel",
   "height": 900
  }
 ],
 "id": "AnimatedImageResource_254978A7_31B6_EB89_41C1_B7D785C01B0E",
 "rowCount": 6,
 "class": "AnimatedImageResource"
},
{
 "colCount": 4,
 "frameCount": 24,
 "frameDuration": 41,
 "levels": [
  {
   "url": "media/panorama_3BFC8212_31B5_1E88_41C0_947395DE71AB_0_HS_1_0.png",
   "width": 1080,
   "class": "ImageResourceLevel",
   "height": 900
  }
 ],
 "id": "AnimatedImageResource_254938A7_31B6_EB89_41B1_221E6471FD0E",
 "rowCount": 6,
 "class": "AnimatedImageResource"
},
{
 "colCount": 4,
 "frameCount": 24,
 "frameDuration": 41,
 "levels": [
  {
   "url": "media/panorama_3BFCD072_31B5_3A88_41A4_A904D5741A74_0_HS_0_0.png",
   "width": 1080,
   "class": "ImageResourceLevel",
   "height": 900
  }
 ],
 "id": "AnimatedImageResource_10A25C59_3273_EAB9_41AD_1CEBEFCBB2F4",
 "rowCount": 6,
 "class": "AnimatedImageResource"
},
{
 "colCount": 4,
 "frameCount": 24,
 "frameDuration": 41,
 "levels": [
  {
   "url": "media/panorama_3BFCD072_31B5_3A88_41A4_A904D5741A74_0_HS_1_0.png",
   "width": 1080,
   "class": "ImageResourceLevel",
   "height": 900
  }
 ],
 "id": "AnimatedImageResource_10A20C59_3273_EAB8_41AC_EFE7A56C6D6C",
 "rowCount": 6,
 "class": "AnimatedImageResource"
},
{
 "colCount": 4,
 "frameCount": 24,
 "frameDuration": 41,
 "levels": [
  {
   "url": "media/panorama_3BFC76D6_31B5_278B_41B8_0A5DB9710072_0_HS_0_0.png",
   "width": 1080,
   "class": "ImageResourceLevel",
   "height": 900
  }
 ],
 "id": "AnimatedImageResource_10ACDC58_3273_EAB8_41C2_B1B2E9B2417E",
 "rowCount": 6,
 "class": "AnimatedImageResource"
},
{
 "colCount": 4,
 "frameCount": 24,
 "frameDuration": 41,
 "levels": [
  {
   "url": "media/panorama_3BFC76D6_31B5_278B_41B8_0A5DB9710072_0_HS_1_0.png",
   "width": 1080,
   "class": "ImageResourceLevel",
   "height": 900
  }
 ],
 "id": "AnimatedImageResource_10AC8C58_3273_EAB8_41B5_D8DC05C43C97",
 "rowCount": 6,
 "class": "AnimatedImageResource"
},
{
 "colCount": 4,
 "frameCount": 24,
 "frameDuration": 41,
 "levels": [
  {
   "url": "media/panorama_3BFC97F1_31B5_6588_4198_B9858A962AA2_0_HS_0_0.png",
   "width": 1080,
   "class": "ImageResourceLevel",
   "height": 900
  }
 ],
 "id": "AnimatedImageResource_10AEAC52_3273_EA88_41AE_4D6CA82153E6",
 "rowCount": 6,
 "class": "AnimatedImageResource"
},
{
 "colCount": 4,
 "frameCount": 24,
 "frameDuration": 41,
 "levels": [
  {
   "url": "media/panorama_3BFC97F1_31B5_6588_4198_B9858A962AA2_0_HS_1_0.png",
   "width": 1080,
   "class": "ImageResourceLevel",
   "height": 900
  }
 ],
 "id": "AnimatedImageResource_10AD5C57_3273_EA88_41C3_FB8831F62C10",
 "rowCount": 6,
 "class": "AnimatedImageResource"
},
{
 "colCount": 4,
 "frameCount": 24,
 "frameDuration": 41,
 "levels": [
  {
   "url": "media/panorama_3BFCBA35_31B5_2E89_41BD_C682E2F42059_0_HS_0_0.png",
   "width": 1080,
   "class": "ImageResourceLevel",
   "height": 900
  }
 ],
 "id": "AnimatedImageResource_10A2EC5A_3273_EABB_41B8_FAAF8E818255",
 "rowCount": 6,
 "class": "AnimatedImageResource"
},
{
 "colCount": 4,
 "frameCount": 24,
 "frameDuration": 41,
 "levels": [
  {
   "url": "media/panorama_3BFCBA35_31B5_2E89_41BD_C682E2F42059_0_HS_1_0.png",
   "width": 1080,
   "class": "ImageResourceLevel",
   "height": 900
  }
 ],
 "id": "AnimatedImageResource_10A29C5A_3273_EABB_4195_D3A39BB85D8C",
 "rowCount": 6,
 "class": "AnimatedImageResource"
},
{
 "colCount": 4,
 "frameCount": 24,
 "frameDuration": 41,
 "levels": [
  {
   "url": "media/panorama_3BFC7CBA_31B5_6BFB_41B3_E66C40430C60_0_HS_0_0.png",
   "width": 1080,
   "class": "ImageResourceLevel",
   "height": 900
  }
 ],
 "id": "AnimatedImageResource_10ADEC58_3273_EA87_41BA_4B01520E4A61",
 "rowCount": 6,
 "class": "AnimatedImageResource"
},
{
 "colCount": 4,
 "frameCount": 24,
 "frameDuration": 41,
 "levels": [
  {
   "url": "media/panorama_3BFC7CBA_31B5_6BFB_41B3_E66C40430C60_0_HS_1_0.png",
   "width": 1080,
   "class": "ImageResourceLevel",
   "height": 900
  }
 ],
 "id": "AnimatedImageResource_10AD9C58_3273_EA87_41C4_C93CB18A40C4",
 "rowCount": 6,
 "class": "AnimatedImageResource"
},
{
 "colCount": 4,
 "frameCount": 24,
 "frameDuration": 41,
 "levels": [
  {
   "url": "media/panorama_3BF41E2B_31B5_6699_41B2_3977352C0B36_0_HS_0_0.png",
   "width": 1080,
   "class": "ImageResourceLevel",
   "height": 900
  }
 ],
 "id": "AnimatedImageResource_10AF6C51_3273_EA88_41B9_E930AEAD924C",
 "rowCount": 6,
 "class": "AnimatedImageResource"
},
{
 "colCount": 4,
 "frameCount": 24,
 "frameDuration": 41,
 "levels": [
  {
   "url": "media/panorama_3BF41E2B_31B5_6699_41B2_3977352C0B36_0_HS_1_0.png",
   "width": 1080,
   "class": "ImageResourceLevel",
   "height": 900
  }
 ],
 "id": "AnimatedImageResource_10AE5C52_3273_EA8B_41B7_DBAACCF6D5DE",
 "rowCount": 6,
 "class": "AnimatedImageResource"
},
{
 "colCount": 4,
 "frameCount": 24,
 "frameDuration": 41,
 "levels": [
  {
   "url": "media/panorama_3BF41E2B_31B5_6699_41B2_3977352C0B36_0_HS_2_0.png",
   "width": 1080,
   "class": "ImageResourceLevel",
   "height": 900
  }
 ],
 "id": "AnimatedImageResource_10AE0C52_3273_EA8B_41B5_90C7F34E240E",
 "rowCount": 6,
 "class": "AnimatedImageResource"
},
{
 "colCount": 4,
 "frameCount": 24,
 "frameDuration": 41,
 "levels": [
  {
   "url": "media/panorama_3BFC8571_31B5_3A88_41A3_29EE57876357_0_HS_0_0.png",
   "width": 1080,
   "class": "ImageResourceLevel",
   "height": 900
  }
 ],
 "id": "AnimatedImageResource_10A2BC59_3273_EAB8_41B8_FAC93CA45178",
 "rowCount": 6,
 "class": "AnimatedImageResource"
},
{
 "colCount": 4,
 "frameCount": 24,
 "frameDuration": 41,
 "levels": [
  {
   "url": "media/panorama_3BFC8571_31B5_3A88_41A3_29EE57876357_0_HS_1_0.png",
   "width": 1080,
   "class": "ImageResourceLevel",
   "height": 900
  }
 ],
 "id": "AnimatedImageResource_10A23C5A_3273_EABB_4188_0DBF09ABFD44",
 "rowCount": 6,
 "class": "AnimatedImageResource"
}],
 "backgroundPreloadEnabled": true,
 "class": "Player",
 "paddingTop": 0,
 "paddingBottom": 0,
 "borderSize": 0,
 "paddingLeft": 0,
 "contentOpaque": false,
 "scripts": {
  "resumeGlobalAudios": function(caller){  if (window.pauseGlobalAudiosState == undefined || !(caller in window.pauseGlobalAudiosState)) return; var audiosPaused = window.pauseGlobalAudiosState[caller]; delete window.pauseGlobalAudiosState[caller]; var values = Object.values(window.pauseGlobalAudiosState); for (var i = 0, count = values.length; i<count; ++i) { var objAudios = values[i]; for (var j = audiosPaused.length-1; j>=0; --j) { var a = audiosPaused[j]; if(objAudios.indexOf(a) != -1) audiosPaused.splice(j, 1); } } for (var i = 0, count = audiosPaused.length; i<count; ++i) { var a = audiosPaused[i]; if (a.get('state') == 'paused') a.play(); } },
  "getMediaWidth": function(media){  switch(media.get('class')){ case 'Video360': var res = media.get('video'); if(res instanceof Array){ var maxW=0; for(var i=0; i<res.length; i++){ var r = res[i]; if(r.get('width') > maxW) maxW = r.get('width'); } return maxW; }else{ return r.get('width') } default: return media.get('width'); } },
  "setStartTimeVideoSync": function(video, player){  this.setStartTimeVideo(video, player.get('currentTime')); },
  "setComponentVisibility": function(component, visible, applyAt, effect, propertyEffect, ignoreClearTimeout){  var keepVisibility = this.getKey('keepVisibility_' + component.get('id')); if(keepVisibility) return; this.unregisterKey('visibility_'+component.get('id')); var changeVisibility = function(){ if(effect && propertyEffect){ component.set(propertyEffect, effect); } component.set('visible', visible); if(component.get('class') == 'ViewerArea'){ try{ if(visible) component.restart(); else if(component.get('playbackState') == 'playing') component.pause(); } catch(e){}; } }; var effectTimeoutName = 'effectTimeout_'+component.get('id'); if(!ignoreClearTimeout && window.hasOwnProperty(effectTimeoutName)){ var effectTimeout = window[effectTimeoutName]; if(effectTimeout instanceof Array){ for(var i=0; i<effectTimeout.length; i++){ clearTimeout(effectTimeout[i]) } }else{ clearTimeout(effectTimeout); } delete window[effectTimeoutName]; } else if(visible == component.get('visible') && !ignoreClearTimeout) return; if(applyAt && applyAt > 0){ var effectTimeout = setTimeout(function(){ if(window[effectTimeoutName] instanceof Array) { var arrayTimeoutVal = window[effectTimeoutName]; var index = arrayTimeoutVal.indexOf(effectTimeout); arrayTimeoutVal.splice(index, 1); if(arrayTimeoutVal.length == 0){ delete window[effectTimeoutName]; } }else{ delete window[effectTimeoutName]; } changeVisibility(); }, applyAt); if(window.hasOwnProperty(effectTimeoutName)){ window[effectTimeoutName] = [window[effectTimeoutName], effectTimeout]; }else{ window[effectTimeoutName] = effectTimeout; } } else{ changeVisibility(); } },
  "historyGoBack": function(playList){  var history = this.get('data')['history'][playList.get('id')]; if(history != undefined) { history.back(); } },
  "triggerOverlay": function(overlay, eventName){  if(overlay.get('areas') != undefined) { var areas = overlay.get('areas'); for(var i = 0; i<areas.length; ++i) { areas[i].trigger(eventName); } } else { overlay.trigger(eventName); } },
  "setMainMediaByIndex": function(index){  var item = undefined; if(index >= 0 && index < this.mainPlayList.get('items').length){ this.mainPlayList.set('selectedIndex', index); item = this.mainPlayList.get('items')[index]; } return item; },
  "stopAndGoCamera": function(camera, ms){  var sequence = camera.get('initialSequence'); sequence.pause(); var timeoutFunction = function(){ sequence.play(); }; setTimeout(timeoutFunction, ms); },
  "setPanoramaCameraWithCurrentSpot": function(playListItem){  var currentPlayer = this.getActivePlayerWithViewer(this.MainViewer); if(currentPlayer == undefined){ return; } var playerClass = currentPlayer.get('class'); if(playerClass != 'PanoramaPlayer' && playerClass != 'Video360Player'){ return; } var fromMedia = currentPlayer.get('panorama'); if(fromMedia == undefined) { fromMedia = currentPlayer.get('video'); } var panorama = playListItem.get('media'); var newCamera = this.cloneCamera(playListItem.get('camera')); this.setCameraSameSpotAsMedia(newCamera, fromMedia); this.startPanoramaWithCamera(panorama, newCamera); },
  "fixTogglePlayPauseButton": function(player){  var state = player.get('state'); var buttons = player.get('buttonPlayPause'); if(typeof buttons !== 'undefined' && player.get('state') == 'playing'){ if(!Array.isArray(buttons)) buttons = [buttons]; for(var i = 0; i<buttons.length; ++i) buttons[i].set('pressed', true); } },
  "getOverlays": function(media){  switch(media.get('class')){ case 'Panorama': var overlays = media.get('overlays').concat() || []; var frames = media.get('frames'); for(var j = 0; j<frames.length; ++j){ overlays = overlays.concat(frames[j].get('overlays') || []); } return overlays; case 'Video360': case 'Map': return media.get('overlays') || []; default: return []; } },
  "getGlobalAudio": function(audio){  var audios = window.currentGlobalAudios; if(audios != undefined && audio.get('id') in audios){ audio = audios[audio.get('id')]; } return audio; },
  "getKey": function(key){  return window[key]; },
  "showWindow": function(w, autoCloseMilliSeconds, containsAudio){  if(w.get('visible') == true){ return; } var closeFunction = function(){ clearAutoClose(); this.resumePlayers(playersPaused, !containsAudio); w.unbind('close', closeFunction, this); }; var clearAutoClose = function(){ w.unbind('click', clearAutoClose, this); if(timeoutID != undefined){ clearTimeout(timeoutID); } }; var timeoutID = undefined; if(autoCloseMilliSeconds){ var autoCloseFunction = function(){ w.hide(); }; w.bind('click', clearAutoClose, this); timeoutID = setTimeout(autoCloseFunction, autoCloseMilliSeconds); } var playersPaused = this.pauseCurrentPlayers(!containsAudio); w.bind('close', closeFunction, this); w.show(this, true); },
  "setOverlayBehaviour": function(overlay, media, action){  var executeFunc = function() { switch(action){ case 'triggerClick': this.triggerOverlay(overlay, 'click'); break; case 'stop': case 'play': case 'pause': overlay[action](); break; case 'togglePlayPause': case 'togglePlayStop': if(overlay.get('state') == 'playing') overlay[action == 'togglePlayPause' ? 'pause' : 'stop'](); else overlay.play(); break; } if(window.overlaysDispatched == undefined) window.overlaysDispatched = {}; var id = overlay.get('id'); window.overlaysDispatched[id] = true; setTimeout(function(){ delete window.overlaysDispatched[id]; }, 2000); }; if(window.overlaysDispatched != undefined && overlay.get('id') in window.overlaysDispatched) return; var playList = this.getPlayListWithMedia(media, true); if(playList != undefined){ var item = this.getPlayListItemByMedia(playList, media); if(playList.get('items').indexOf(item) != playList.get('selectedIndex')){ var beginFunc = function(e){ item.unbind('begin', beginFunc, this); executeFunc.call(this); }; item.bind('begin', beginFunc, this); return; } } executeFunc.call(this); },
  "getMediaHeight": function(media){  switch(media.get('class')){ case 'Video360': var res = media.get('video'); if(res instanceof Array){ var maxH=0; for(var i=0; i<res.length; i++){ var r = res[i]; if(r.get('height') > maxH) maxH = r.get('height'); } return maxH; }else{ return r.get('height') } default: return media.get('height'); } },
  "getPlayListWithMedia": function(media, onlySelected){  var playLists = this.getByClassName('PlayList'); for(var i = 0, count = playLists.length; i<count; ++i){ var playList = playLists[i]; if(onlySelected && playList.get('selectedIndex') == -1) continue; if(this.getPlayListItemByMedia(playList, media) != undefined) return playList; } return undefined; },
  "playAudioList": function(audios){  if(audios.length == 0) return; var currentAudioCount = -1; var currentAudio; var playGlobalAudioFunction = this.playGlobalAudio; var playNext = function(){ if(++currentAudioCount >= audios.length) currentAudioCount = 0; currentAudio = audios[currentAudioCount]; playGlobalAudioFunction(currentAudio, playNext); }; playNext(); },
  "getPlayListItems": function(media, player){  var itemClass = (function() { switch(media.get('class')) { case 'Panorama': case 'LivePanorama': case 'HDRPanorama': return 'PanoramaPlayListItem'; case 'Video360': return 'Video360PlayListItem'; case 'PhotoAlbum': return 'PhotoAlbumPlayListItem'; case 'Map': return 'MapPlayListItem'; case 'Video': return 'VideoPlayListItem'; } })(); if (itemClass != undefined) { var items = this.getByClassName(itemClass); for (var i = items.length-1; i>=0; --i) { var item = items[i]; if(item.get('media') != media || (player != undefined && item.get('player') != player)) { items.splice(i, 1); } } return items; } else { return []; } },
  "getMediaFromPlayer": function(player){  switch(player.get('class')){ case 'PanoramaPlayer': return player.get('panorama') || player.get('video'); case 'VideoPlayer': case 'Video360Player': return player.get('video'); case 'PhotoAlbumPlayer': return player.get('photoAlbum'); case 'MapPlayer': return player.get('map'); } },
  "registerKey": function(key, value){  window[key] = value; },
  "pauseGlobalAudios": function(caller, exclude){  if (window.pauseGlobalAudiosState == undefined) window.pauseGlobalAudiosState = {}; if (window.pauseGlobalAudiosList == undefined) window.pauseGlobalAudiosList = []; if (caller in window.pauseGlobalAudiosState) { return; } var audios = this.getByClassName('Audio').concat(this.getByClassName('VideoPanoramaOverlay')); if (window.currentGlobalAudios != undefined) audios = audios.concat(Object.values(window.currentGlobalAudios)); var audiosPaused = []; var values = Object.values(window.pauseGlobalAudiosState); for (var i = 0, count = values.length; i<count; ++i) { var objAudios = values[i]; for (var j = 0; j<objAudios.length; ++j) { var a = objAudios[j]; if(audiosPaused.indexOf(a) == -1) audiosPaused.push(a); } } window.pauseGlobalAudiosState[caller] = audiosPaused; for (var i = 0, count = audios.length; i < count; ++i) { var a = audios[i]; if (a.get('state') == 'playing' && (exclude == undefined || exclude.indexOf(a) == -1)) { a.pause(); audiosPaused.push(a); } } },
  "getCurrentPlayerWithMedia": function(media){  var playerClass = undefined; var mediaPropertyName = undefined; switch(media.get('class')) { case 'Panorama': case 'LivePanorama': case 'HDRPanorama': playerClass = 'PanoramaPlayer'; mediaPropertyName = 'panorama'; break; case 'Video360': playerClass = 'PanoramaPlayer'; mediaPropertyName = 'video'; break; case 'PhotoAlbum': playerClass = 'PhotoAlbumPlayer'; mediaPropertyName = 'photoAlbum'; break; case 'Map': playerClass = 'MapPlayer'; mediaPropertyName = 'map'; break; case 'Video': playerClass = 'VideoPlayer'; mediaPropertyName = 'video'; break; }; if(playerClass != undefined) { var players = this.getByClassName(playerClass); for(var i = 0; i<players.length; ++i){ var player = players[i]; if(player.get(mediaPropertyName) == media) { return player; } } } else { return undefined; } },
  "loadFromCurrentMediaPlayList": function(playList, delta){  var currentIndex = playList.get('selectedIndex'); var totalItems = playList.get('items').length; var newIndex = (currentIndex + delta) % totalItems; while(newIndex < 0){ newIndex = totalItems + newIndex; }; if(currentIndex != newIndex){ playList.set('selectedIndex', newIndex); } },
  "showComponentsWhileMouseOver": function(parentComponent, components, durationVisibleWhileOut){  var setVisibility = function(visible){ for(var i = 0, length = components.length; i<length; i++){ var component = components[i]; if(component.get('class') == 'HTMLText' && (component.get('html') == '' || component.get('html') == undefined)) { continue; } component.set('visible', visible); } }; if (this.rootPlayer.get('touchDevice') == true){ setVisibility(true); } else { var timeoutID = -1; var rollOverFunction = function(){ setVisibility(true); if(timeoutID >= 0) clearTimeout(timeoutID); parentComponent.unbind('rollOver', rollOverFunction, this); parentComponent.bind('rollOut', rollOutFunction, this); }; var rollOutFunction = function(){ var timeoutFunction = function(){ setVisibility(false); parentComponent.unbind('rollOver', rollOverFunction, this); }; parentComponent.unbind('rollOut', rollOutFunction, this); parentComponent.bind('rollOver', rollOverFunction, this); timeoutID = setTimeout(timeoutFunction, durationVisibleWhileOut); }; parentComponent.bind('rollOver', rollOverFunction, this); } },
  "getActivePlayerWithViewer": function(viewerArea){  var players = this.getByClassName('PanoramaPlayer'); players = players.concat(this.getByClassName('VideoPlayer')); players = players.concat(this.getByClassName('Video360Player')); players = players.concat(this.getByClassName('PhotoAlbumPlayer')); players = players.concat(this.getByClassName('MapPlayer')); var i = players.length; while(i-- > 0){ var player = players[i]; if(player.get('viewerArea') == viewerArea) { var playerClass = player.get('class'); if(playerClass == 'PanoramaPlayer' && (player.get('panorama') != undefined || player.get('video') != undefined)) return player; else if((playerClass == 'VideoPlayer' || playerClass == 'Video360Player') && player.get('video') != undefined) return player; else if(playerClass == 'PhotoAlbumPlayer' && player.get('photoAlbum') != undefined) return player; else if(playerClass == 'MapPlayer' && player.get('map') != undefined) return player; } } return undefined; },
  "historyGoForward": function(playList){  var history = this.get('data')['history'][playList.get('id')]; if(history != undefined) { history.forward(); } },
  "init": function(){  if(!Object.hasOwnProperty('values')) { Object.values = function(o){ return Object.keys(o).map(function(e) { return o[e]; }); }; } var history = this.get('data')['history']; var playListChangeFunc = function(e){ var playList = e.source; var index = playList.get('selectedIndex'); if(index < 0) return; var id = playList.get('id'); if(!history.hasOwnProperty(id)) history[id] = new HistoryData(playList); history[id].add(index); }; var playLists = this.getByClassName('PlayList'); for(var i = 0, count = playLists.length; i<count; ++i) { var playList = playLists[i]; playList.bind('change', playListChangeFunc, this); } },
  "changePlayListWithSameSpot": function(playList, newIndex){  var currentIndex = playList.get('selectedIndex'); if (currentIndex >= 0 && newIndex >= 0 && currentIndex != newIndex) { var currentItem = playList.get('items')[currentIndex]; var newItem = playList.get('items')[newIndex]; var currentPlayer = currentItem.get('player'); var newPlayer = newItem.get('player'); if ((currentPlayer.get('class') == 'PanoramaPlayer' || currentPlayer.get('class') == 'Video360Player') && (newPlayer.get('class') == 'PanoramaPlayer' || newPlayer.get('class') == 'Video360Player')) { var newCamera = this.cloneCamera(newItem.get('camera')); this.setCameraSameSpotAsMedia(newCamera, currentItem.get('media')); this.startPanoramaWithCamera(newItem.get('media'), newCamera); } } },
  "getPlayListItemByMedia": function(playList, media){  var items = playList.get('items'); for(var j = 0, countJ = items.length; j<countJ; ++j){ var item = items[j]; if(item.get('media') == media) return item; } return undefined; },
  "getCurrentPlayers": function(){  var players = this.getByClassName('PanoramaPlayer'); players = players.concat(this.getByClassName('VideoPlayer')); players = players.concat(this.getByClassName('Video360Player')); players = players.concat(this.getByClassName('PhotoAlbumPlayer')); return players; },
  "unregisterKey": function(key){  delete window[key]; },
  "initGA": function(){  var sendFunc = function(category, event, label) { ga('send', 'event', category, event, label); }; var media = this.getByClassName('Panorama'); media = media.concat(this.getByClassName('Video360')); media = media.concat(this.getByClassName('Map')); for(var i = 0, countI = media.length; i<countI; ++i){ var m = media[i]; var mediaLabel = m.get('label'); var overlays = this.getOverlays(m); for(var j = 0, countJ = overlays.length; j<countJ; ++j){ var overlay = overlays[j]; var overlayLabel = overlay.get('data') != undefined ? mediaLabel + ' - ' + overlay.get('data')['label'] : mediaLabel; switch(overlay.get('class')) { case 'HotspotPanoramaOverlay': case 'HotspotMapOverlay': var areas = overlay.get('areas'); for (var z = 0; z<areas.length; ++z) { areas[z].bind('click', sendFunc.bind(this, 'Hotspot', 'click', overlayLabel), this); } break; case 'CeilingCapPanoramaOverlay': case 'TripodCapPanoramaOverlay': overlay.bind('click', sendFunc.bind(this, 'Cap', 'click', overlayLabel), this); break; } } } var components = this.getByClassName('Button'); components = components.concat(this.getByClassName('IconButton')); for(var i = 0, countI = components.length; i<countI; ++i){ var c = components[i]; var componentLabel = c.get('data')['name']; c.bind('click', sendFunc.bind(this, 'Skin', 'click', componentLabel), this); } var items = this.getByClassName('PlayListItem'); var media2Item = {}; for(var i = 0, countI = items.length; i<countI; ++i) { var item = items[i]; var media = item.get('media'); if(!(media.get('id') in media2Item)) { item.bind('begin', sendFunc.bind(this, 'Media', 'play', media.get('label')), this); media2Item[media.get('id')] = item; } } },
  "setPanoramaCameraWithSpot": function(playListItem, yaw, pitch){  var panorama = playListItem.get('media'); var newCamera = this.cloneCamera(playListItem.get('camera')); var initialPosition = newCamera.get('initialPosition'); initialPosition.set('yaw', yaw); initialPosition.set('pitch', pitch); this.startPanoramaWithCamera(panorama, newCamera); },
  "pauseGlobalAudiosWhilePlayItem": function(playList, index, exclude){  var self = this; var item = playList.get('items')[index]; var media = item.get('media'); var player = item.get('player'); var caller = media.get('id'); var endFunc = function(){ if(playList.get('selectedIndex') != index) { if(hasState){ player.unbind('stateChange', stateChangeFunc, self); } self.resumeGlobalAudios(caller); } }; var stateChangeFunc = function(event){ var state = event.data.state; if(state == 'stopped'){ this.resumeGlobalAudios(caller); } else if(state == 'playing'){ this.pauseGlobalAudios(caller, exclude); } }; var mediaClass = media.get('class'); var hasState = mediaClass == 'Video360' || mediaClass == 'Video'; if(hasState){ player.bind('stateChange', stateChangeFunc, this); } this.pauseGlobalAudios(caller, exclude); this.executeFunctionWhenChange(playList, index, endFunc, endFunc); },
  "setEndToItemIndex": function(playList, fromIndex, toIndex){  var endFunction = function(){ if(playList.get('selectedIndex') == fromIndex) playList.set('selectedIndex', toIndex); }; this.executeFunctionWhenChange(playList, fromIndex, endFunction); },
  "getPixels": function(value){  var result = new RegExp('((\\+|\\-)?\\d+(\\.\\d*)?)(px|vw|vh|vmin|vmax)?', 'i').exec(value); if (result == undefined) { return 0; } var num = parseFloat(result[1]); var unit = result[4]; var vw = this.rootPlayer.get('actualWidth') / 100; var vh = this.rootPlayer.get('actualHeight') / 100; switch(unit) { case 'vw': return num * vw; case 'vh': return num * vh; case 'vmin': return num * Math.min(vw, vh); case 'vmax': return num * Math.max(vw, vh); default: return num; } },
  "playGlobalAudioWhilePlay": function(playList, index, audio, endCallback){  var changeFunction = function(event){ if(event.data.previousSelectedIndex == index){ this.stopGlobalAudio(audio); if(isPanorama) { var media = playListItem.get('media'); var audios = media.get('audios'); audios.splice(audios.indexOf(audio), 1); media.set('audios', audios); } playList.unbind('change', changeFunction, this); if(endCallback) endCallback(); } }; var audios = window.currentGlobalAudios; if(audios && audio.get('id') in audios){ audio = audios[audio.get('id')]; if(audio.get('state') != 'playing'){ audio.play(); } return audio; } playList.bind('change', changeFunction, this); var playListItem = playList.get('items')[index]; var isPanorama = playListItem.get('class') == 'PanoramaPlayListItem'; if(isPanorama) { var media = playListItem.get('media'); var audios = (media.get('audios') || []).slice(); if(audio.get('class') == 'MediaAudio') { var panoramaAudio = this.rootPlayer.createInstance('PanoramaAudio'); panoramaAudio.set('autoplay', false); panoramaAudio.set('audio', audio.get('audio')); panoramaAudio.set('loop', audio.get('loop')); panoramaAudio.set('id', audio.get('id')); var stateChangeFunctions = audio.getBindings('stateChange'); for(var i = 0; i<stateChangeFunctions.length; ++i){ var f = stateChangeFunctions[i]; if(typeof f == 'string') f = new Function('event', f); panoramaAudio.bind('stateChange', f, this); } audio = panoramaAudio; } audios.push(audio); media.set('audios', audios); } return this.playGlobalAudio(audio, endCallback); },
  "shareWhatsapp": function(url){  window.open('https://api.whatsapp.com/send/?text=' + encodeURIComponent(url), '_blank'); },
  "keepComponentVisibility": function(component, keep){  var key = 'keepVisibility_' + component.get('id'); var value = this.getKey(key); if(value == undefined && keep) { this.registerKey(key, keep); } else if(value != undefined && !keep) { this.unregisterKey(key); } },
  "executeFunctionWhenChange": function(playList, index, endFunction, changeFunction){  var endObject = undefined; var changePlayListFunction = function(event){ if(event.data.previousSelectedIndex == index){ if(changeFunction) changeFunction.call(this); if(endFunction && endObject) endObject.unbind('end', endFunction, this); playList.unbind('change', changePlayListFunction, this); } }; if(endFunction){ var playListItem = playList.get('items')[index]; if(playListItem.get('class') == 'PanoramaPlayListItem'){ var camera = playListItem.get('camera'); if(camera != undefined) endObject = camera.get('initialSequence'); if(endObject == undefined) endObject = camera.get('idleSequence'); } else{ endObject = playListItem.get('media'); } if(endObject){ endObject.bind('end', endFunction, this); } } playList.bind('change', changePlayListFunction, this); },
  "getComponentByName": function(name){  var list = this.getByClassName('UIComponent'); for(var i = 0, count = list.length; i<count; ++i){ var component = list[i]; var data = component.get('data'); if(data != undefined && data.name == name){ return component; } } return undefined; },
  "updateVideoCues": function(playList, index){  var playListItem = playList.get('items')[index]; var video = playListItem.get('media'); if(video.get('cues').length == 0) return; var player = playListItem.get('player'); var cues = []; var changeFunction = function(){ if(playList.get('selectedIndex') != index){ video.unbind('cueChange', cueChangeFunction, this); playList.unbind('change', changeFunction, this); } }; var cueChangeFunction = function(event){ var activeCues = event.data.activeCues; for(var i = 0, count = cues.length; i<count; ++i){ var cue = cues[i]; if(activeCues.indexOf(cue) == -1 && (cue.get('startTime') > player.get('currentTime') || cue.get('endTime') < player.get('currentTime')+0.5)){ cue.trigger('end'); } } cues = activeCues; }; video.bind('cueChange', cueChangeFunction, this); playList.bind('change', changeFunction, this); },
  "autotriggerAtStart": function(playList, callback, once){  var onChange = function(event){ callback(); if(once == true) playList.unbind('change', onChange, this); }; playList.bind('change', onChange, this); },
  "showPopupImage": function(image, toggleImage, customWidth, customHeight, showEffect, hideEffect, closeButtonProperties, autoCloseMilliSeconds, audio, stopBackgroundAudio, loadedCallback, hideCallback){  var self = this; var closed = false; var playerClickFunction = function() { zoomImage.unbind('loaded', loadedFunction, self); hideFunction(); }; var clearAutoClose = function(){ zoomImage.unbind('click', clearAutoClose, this); if(timeoutID != undefined){ clearTimeout(timeoutID); } }; var resizeFunction = function(){ setTimeout(setCloseButtonPosition, 0); }; var loadedFunction = function(){ self.unbind('click', playerClickFunction, self); veil.set('visible', true); setCloseButtonPosition(); closeButton.set('visible', true); zoomImage.unbind('loaded', loadedFunction, this); zoomImage.bind('userInteractionStart', userInteractionStartFunction, this); zoomImage.bind('userInteractionEnd', userInteractionEndFunction, this); zoomImage.bind('resize', resizeFunction, this); timeoutID = setTimeout(timeoutFunction, 200); }; var timeoutFunction = function(){ timeoutID = undefined; if(autoCloseMilliSeconds){ var autoCloseFunction = function(){ hideFunction(); }; zoomImage.bind('click', clearAutoClose, this); timeoutID = setTimeout(autoCloseFunction, autoCloseMilliSeconds); } zoomImage.bind('backgroundClick', hideFunction, this); if(toggleImage) { zoomImage.bind('click', toggleFunction, this); zoomImage.set('imageCursor', 'hand'); } closeButton.bind('click', hideFunction, this); if(loadedCallback) loadedCallback(); }; var hideFunction = function() { self.MainViewer.set('toolTipEnabled', true); closed = true; if(timeoutID) clearTimeout(timeoutID); if (timeoutUserInteractionID) clearTimeout(timeoutUserInteractionID); if(autoCloseMilliSeconds) clearAutoClose(); if(hideCallback) hideCallback(); zoomImage.set('visible', false); if(hideEffect && hideEffect.get('duration') > 0){ hideEffect.bind('end', endEffectFunction, this); } else{ zoomImage.set('image', null); } closeButton.set('visible', false); veil.set('visible', false); self.unbind('click', playerClickFunction, self); zoomImage.unbind('backgroundClick', hideFunction, this); zoomImage.unbind('userInteractionStart', userInteractionStartFunction, this); zoomImage.unbind('userInteractionEnd', userInteractionEndFunction, this, true); zoomImage.unbind('resize', resizeFunction, this); if(toggleImage) { zoomImage.unbind('click', toggleFunction, this); zoomImage.set('cursor', 'default'); } closeButton.unbind('click', hideFunction, this); self.resumePlayers(playersPaused, audio == null || stopBackgroundAudio); if(audio){ if(stopBackgroundAudio){ self.resumeGlobalAudios(); } self.stopGlobalAudio(audio); } }; var endEffectFunction = function() { zoomImage.set('image', null); hideEffect.unbind('end', endEffectFunction, this); }; var toggleFunction = function() { zoomImage.set('image', isToggleVisible() ? image : toggleImage); }; var isToggleVisible = function() { return zoomImage.get('image') == toggleImage; }; var setCloseButtonPosition = function() { var right = zoomImage.get('actualWidth') - zoomImage.get('imageLeft') - zoomImage.get('imageWidth') + 10; var top = zoomImage.get('imageTop') + 10; if(right < 10) right = 10; if(top < 10) top = 10; closeButton.set('right', right); closeButton.set('top', top); }; var userInteractionStartFunction = function() { if(timeoutUserInteractionID){ clearTimeout(timeoutUserInteractionID); timeoutUserInteractionID = undefined; } else{ closeButton.set('visible', false); } }; var userInteractionEndFunction = function() { if(!closed){ timeoutUserInteractionID = setTimeout(userInteractionTimeoutFunction, 300); } }; var userInteractionTimeoutFunction = function() { timeoutUserInteractionID = undefined; closeButton.set('visible', true); setCloseButtonPosition(); }; this.MainViewer.set('toolTipEnabled', false); var veil = this.veilPopupPanorama; var zoomImage = this.zoomImagePopupPanorama; var closeButton = this.closeButtonPopupPanorama; if(closeButtonProperties){ for(var key in closeButtonProperties){ closeButton.set(key, closeButtonProperties[key]); } } var playersPaused = this.pauseCurrentPlayers(audio == null || !stopBackgroundAudio); if(audio){ if(stopBackgroundAudio){ this.pauseGlobalAudios(); } this.playGlobalAudio(audio); } var timeoutID = undefined; var timeoutUserInteractionID = undefined; zoomImage.bind('loaded', loadedFunction, this); setTimeout(function(){ self.bind('click', playerClickFunction, self, false); }, 0); zoomImage.set('image', image); zoomImage.set('customWidth', customWidth); zoomImage.set('customHeight', customHeight); zoomImage.set('showEffect', showEffect); zoomImage.set('hideEffect', hideEffect); zoomImage.set('visible', true); return zoomImage; },
  "setMapLocation": function(panoramaPlayListItem, mapPlayer){  var resetFunction = function(){ panoramaPlayListItem.unbind('stop', resetFunction, this); player.set('mapPlayer', null); }; panoramaPlayListItem.bind('stop', resetFunction, this); var player = panoramaPlayListItem.get('player'); player.set('mapPlayer', mapPlayer); },
  "loopAlbum": function(playList, index){  var playListItem = playList.get('items')[index]; var player = playListItem.get('player'); var loopFunction = function(){ player.play(); }; this.executeFunctionWhenChange(playList, index, loopFunction); },
  "setMainMediaByName": function(name){  var items = this.mainPlayList.get('items'); for(var i = 0; i<items.length; ++i){ var item = items[i]; if(item.get('media').get('label') == name) { this.mainPlayList.set('selectedIndex', i); return item; } } },
  "setStartTimeVideo": function(video, time){  var items = this.getPlayListItems(video); var startTimeBackup = []; var restoreStartTimeFunc = function() { for(var i = 0; i<items.length; ++i){ var item = items[i]; item.set('startTime', startTimeBackup[i]); item.unbind('stop', restoreStartTimeFunc, this); } }; for(var i = 0; i<items.length; ++i) { var item = items[i]; var player = item.get('player'); if(player.get('video') == video && player.get('state') == 'playing') { player.seek(time); } else { startTimeBackup.push(item.get('startTime')); item.set('startTime', time); item.bind('stop', restoreStartTimeFunc, this); } } },
  "setCameraSameSpotAsMedia": function(camera, media){  var player = this.getCurrentPlayerWithMedia(media); if(player != undefined) { var position = camera.get('initialPosition'); position.set('yaw', player.get('yaw')); position.set('pitch', player.get('pitch')); position.set('hfov', player.get('hfov')); } },
  "shareFacebook": function(url){  window.open('https://www.facebook.com/sharer/sharer.php?u=' + url, '_blank'); },
  "playGlobalAudio": function(audio, endCallback){  var endFunction = function(){ audio.unbind('end', endFunction, this); this.stopGlobalAudio(audio); if(endCallback) endCallback(); }; audio = this.getGlobalAudio(audio); var audios = window.currentGlobalAudios; if(!audios){ audios = window.currentGlobalAudios = {}; } audios[audio.get('id')] = audio; if(audio.get('state') == 'playing'){ return audio; } if(!audio.get('loop')){ audio.bind('end', endFunction, this); } audio.play(); return audio; },
  "resumePlayers": function(players, onlyResumeCameraIfPanorama){  for(var i = 0; i<players.length; ++i){ var player = players[i]; if(onlyResumeCameraIfPanorama && player.get('class') == 'PanoramaPlayer' && typeof player.get('video') === 'undefined'){ player.resumeCamera(); } else{ player.play(); } } },
  "showPopupMedia": function(w, media, playList, popupMaxWidth, popupMaxHeight, autoCloseWhenFinished, stopAudios){  var self = this; var closeFunction = function(){ playList.set('selectedIndex', -1); self.MainViewer.set('toolTipEnabled', true); if(stopAudios) { self.resumeGlobalAudios(); } this.resumePlayers(playersPaused, !stopAudios); if(isVideo) { this.unbind('resize', resizeFunction, this); } w.unbind('close', closeFunction, this); }; var endFunction = function(){ w.hide(); }; var resizeFunction = function(){ var getWinValue = function(property){ return w.get(property) || 0; }; var parentWidth = self.get('actualWidth'); var parentHeight = self.get('actualHeight'); var mediaWidth = self.getMediaWidth(media); var mediaHeight = self.getMediaHeight(media); var popupMaxWidthNumber = parseFloat(popupMaxWidth) / 100; var popupMaxHeightNumber = parseFloat(popupMaxHeight) / 100; var windowWidth = popupMaxWidthNumber * parentWidth; var windowHeight = popupMaxHeightNumber * parentHeight; var footerHeight = getWinValue('footerHeight'); var headerHeight = getWinValue('headerHeight'); if(!headerHeight) { var closeButtonHeight = getWinValue('closeButtonIconHeight') + getWinValue('closeButtonPaddingTop') + getWinValue('closeButtonPaddingBottom'); var titleHeight = self.getPixels(getWinValue('titleFontSize')) + getWinValue('titlePaddingTop') + getWinValue('titlePaddingBottom'); headerHeight = closeButtonHeight > titleHeight ? closeButtonHeight : titleHeight; headerHeight += getWinValue('headerPaddingTop') + getWinValue('headerPaddingBottom'); } var contentWindowWidth = windowWidth - getWinValue('bodyPaddingLeft') - getWinValue('bodyPaddingRight') - getWinValue('paddingLeft') - getWinValue('paddingRight'); var contentWindowHeight = windowHeight - headerHeight - footerHeight - getWinValue('bodyPaddingTop') - getWinValue('bodyPaddingBottom') - getWinValue('paddingTop') - getWinValue('paddingBottom'); var parentAspectRatio = contentWindowWidth / contentWindowHeight; var mediaAspectRatio = mediaWidth / mediaHeight; if(parentAspectRatio > mediaAspectRatio) { windowWidth = contentWindowHeight * mediaAspectRatio + getWinValue('bodyPaddingLeft') + getWinValue('bodyPaddingRight') + getWinValue('paddingLeft') + getWinValue('paddingRight'); } else { windowHeight = contentWindowWidth / mediaAspectRatio + headerHeight + footerHeight + getWinValue('bodyPaddingTop') + getWinValue('bodyPaddingBottom') + getWinValue('paddingTop') + getWinValue('paddingBottom'); } if(windowWidth > parentWidth * popupMaxWidthNumber) { windowWidth = parentWidth * popupMaxWidthNumber; } if(windowHeight > parentHeight * popupMaxHeightNumber) { windowHeight = parentHeight * popupMaxHeightNumber; } w.set('width', windowWidth); w.set('height', windowHeight); w.set('x', (parentWidth - getWinValue('actualWidth')) * 0.5); w.set('y', (parentHeight - getWinValue('actualHeight')) * 0.5); }; if(autoCloseWhenFinished){ this.executeFunctionWhenChange(playList, 0, endFunction); } var mediaClass = media.get('class'); var isVideo = mediaClass == 'Video' || mediaClass == 'Video360'; playList.set('selectedIndex', 0); if(isVideo){ this.bind('resize', resizeFunction, this); resizeFunction(); playList.get('items')[0].get('player').play(); } else { w.set('width', popupMaxWidth); w.set('height', popupMaxHeight); } this.MainViewer.set('toolTipEnabled', false); if(stopAudios) { this.pauseGlobalAudios(); } var playersPaused = this.pauseCurrentPlayers(!stopAudios); w.bind('close', closeFunction, this); w.show(this, true); },
  "visibleComponentsIfPlayerFlagEnabled": function(components, playerFlag){  var enabled = this.get(playerFlag); for(var i in components){ components[i].set('visible', enabled); } },
  "cloneCamera": function(camera){  var newCamera = this.rootPlayer.createInstance(camera.get('class')); newCamera.set('id', camera.get('id') + '_copy'); newCamera.set('idleSequence', camera.get('initialSequence')); return newCamera; },
  "changeBackgroundWhilePlay": function(playList, index, color){  var stopFunction = function(event){ playListItem.unbind('stop', stopFunction, this); if((color == viewerArea.get('backgroundColor')) && (colorRatios == viewerArea.get('backgroundColorRatios'))){ viewerArea.set('backgroundColor', backgroundColorBackup); viewerArea.set('backgroundColorRatios', backgroundColorRatiosBackup); } }; var playListItem = playList.get('items')[index]; var player = playListItem.get('player'); var viewerArea = player.get('viewerArea'); var backgroundColorBackup = viewerArea.get('backgroundColor'); var backgroundColorRatiosBackup = viewerArea.get('backgroundColorRatios'); var colorRatios = [0]; if((color != backgroundColorBackup) || (colorRatios != backgroundColorRatiosBackup)){ viewerArea.set('backgroundColor', color); viewerArea.set('backgroundColorRatios', colorRatios); playListItem.bind('stop', stopFunction, this); } },
  "showPopupPanoramaVideoOverlay": function(popupPanoramaOverlay, closeButtonProperties, stopAudios){  var self = this; var showEndFunction = function() { popupPanoramaOverlay.unbind('showEnd', showEndFunction); closeButton.bind('click', hideFunction, this); setCloseButtonPosition(); closeButton.set('visible', true); }; var endFunction = function() { if(!popupPanoramaOverlay.get('loop')) hideFunction(); }; var hideFunction = function() { self.MainViewer.set('toolTipEnabled', true); popupPanoramaOverlay.set('visible', false); closeButton.set('visible', false); closeButton.unbind('click', hideFunction, self); popupPanoramaOverlay.unbind('end', endFunction, self); popupPanoramaOverlay.unbind('hideEnd', hideFunction, self, true); self.resumePlayers(playersPaused, true); if(stopAudios) { self.resumeGlobalAudios(); } }; var setCloseButtonPosition = function() { var right = 10; var top = 10; closeButton.set('right', right); closeButton.set('top', top); }; this.MainViewer.set('toolTipEnabled', false); var closeButton = this.closeButtonPopupPanorama; if(closeButtonProperties){ for(var key in closeButtonProperties){ closeButton.set(key, closeButtonProperties[key]); } } var playersPaused = this.pauseCurrentPlayers(true); if(stopAudios) { this.pauseGlobalAudios(); } popupPanoramaOverlay.bind('end', endFunction, this, true); popupPanoramaOverlay.bind('showEnd', showEndFunction, this, true); popupPanoramaOverlay.bind('hideEnd', hideFunction, this, true); popupPanoramaOverlay.set('visible', true); },
  "updateMediaLabelFromPlayList": function(playList, htmlText, playListItemStopToDispose){  var changeFunction = function(){ var index = playList.get('selectedIndex'); if(index >= 0){ var beginFunction = function(){ playListItem.unbind('begin', beginFunction); setMediaLabel(index); }; var setMediaLabel = function(index){ var media = playListItem.get('media'); var text = media.get('data'); if(!text) text = media.get('label'); setHtml(text); }; var setHtml = function(text){ if(text !== undefined) { htmlText.set('html', '<div style=\"text-align:left\"><SPAN STYLE=\"color:#FFFFFF;font-size:12px;font-family:Verdana\"><span color=\"white\" font-family=\"Verdana\" font-size=\"12px\">' + text + '</SPAN></div>'); } else { htmlText.set('html', ''); } }; var playListItem = playList.get('items')[index]; if(htmlText.get('html')){ setHtml('Loading...'); playListItem.bind('begin', beginFunction); } else{ setMediaLabel(index); } } }; var disposeFunction = function(){ htmlText.set('html', undefined); playList.unbind('change', changeFunction, this); playListItemStopToDispose.unbind('stop', disposeFunction, this); }; if(playListItemStopToDispose){ playListItemStopToDispose.bind('stop', disposeFunction, this); } playList.bind('change', changeFunction, this); changeFunction(); },
  "startPanoramaWithCamera": function(media, camera){  if(window.currentPanoramasWithCameraChanged != undefined && window.currentPanoramasWithCameraChanged.indexOf(media) != -1){ return; } var playLists = this.getByClassName('PlayList'); if(playLists.length == 0) return; var restoreItems = []; for(var i = 0, count = playLists.length; i<count; ++i){ var playList = playLists[i]; var items = playList.get('items'); for(var j = 0, countJ = items.length; j<countJ; ++j){ var item = items[j]; if(item.get('media') == media && (item.get('class') == 'PanoramaPlayListItem' || item.get('class') == 'Video360PlayListItem')){ restoreItems.push({camera: item.get('camera'), item: item}); item.set('camera', camera); } } } if(restoreItems.length > 0) { if(window.currentPanoramasWithCameraChanged == undefined) { window.currentPanoramasWithCameraChanged = [media]; } else { window.currentPanoramasWithCameraChanged.push(media); } var restoreCameraOnStop = function(){ var index = window.currentPanoramasWithCameraChanged.indexOf(media); if(index != -1) { window.currentPanoramasWithCameraChanged.splice(index, 1); } for (var i = 0; i < restoreItems.length; i++) { restoreItems[i].item.set('camera', restoreItems[i].camera); restoreItems[i].item.unbind('stop', restoreCameraOnStop, this); } }; for (var i = 0; i < restoreItems.length; i++) { restoreItems[i].item.bind('stop', restoreCameraOnStop, this); } } },
  "shareTwitter": function(url){  window.open('https://twitter.com/intent/tweet?source=webclient&url=' + url, '_blank'); },
  "setMediaBehaviour": function(playList, index, mediaDispatcher){  var self = this; var stateChangeFunction = function(event){ if(event.data.state == 'stopped'){ dispose.call(this, true); } }; var onBeginFunction = function() { item.unbind('begin', onBeginFunction, self); var media = item.get('media'); if(media.get('class') != 'Panorama' || (media.get('camera') != undefined && media.get('camera').get('initialSequence') != undefined)){ player.bind('stateChange', stateChangeFunction, self); } }; var changeFunction = function(){ var index = playListDispatcher.get('selectedIndex'); if(index != -1){ indexDispatcher = index; dispose.call(this, false); } }; var disposeCallback = function(){ dispose.call(this, false); }; var dispose = function(forceDispose){ if(!playListDispatcher) return; var media = item.get('media'); if((media.get('class') == 'Video360' || media.get('class') == 'Video') && media.get('loop') == true && !forceDispose) return; playList.set('selectedIndex', -1); if(panoramaSequence && panoramaSequenceIndex != -1){ if(panoramaSequence) { if(panoramaSequenceIndex > 0 && panoramaSequence.get('movements')[panoramaSequenceIndex-1].get('class') == 'TargetPanoramaCameraMovement'){ var initialPosition = camera.get('initialPosition'); var oldYaw = initialPosition.get('yaw'); var oldPitch = initialPosition.get('pitch'); var oldHfov = initialPosition.get('hfov'); var previousMovement = panoramaSequence.get('movements')[panoramaSequenceIndex-1]; initialPosition.set('yaw', previousMovement.get('targetYaw')); initialPosition.set('pitch', previousMovement.get('targetPitch')); initialPosition.set('hfov', previousMovement.get('targetHfov')); var restoreInitialPositionFunction = function(event){ initialPosition.set('yaw', oldYaw); initialPosition.set('pitch', oldPitch); initialPosition.set('hfov', oldHfov); itemDispatcher.unbind('end', restoreInitialPositionFunction, this); }; itemDispatcher.bind('end', restoreInitialPositionFunction, this); } panoramaSequence.set('movementIndex', panoramaSequenceIndex); } } if(player){ item.unbind('begin', onBeginFunction, this); player.unbind('stateChange', stateChangeFunction, this); for(var i = 0; i<buttons.length; ++i) { buttons[i].unbind('click', disposeCallback, this); } } if(sameViewerArea){ var currentMedia = this.getMediaFromPlayer(player); if(currentMedia == undefined || currentMedia == item.get('media')){ playListDispatcher.set('selectedIndex', indexDispatcher); } if(playList != playListDispatcher) playListDispatcher.unbind('change', changeFunction, this); } else{ viewerArea.set('visible', viewerVisibility); } playListDispatcher = undefined; }; var mediaDispatcherByParam = mediaDispatcher != undefined; if(!mediaDispatcher){ var currentIndex = playList.get('selectedIndex'); var currentPlayer = (currentIndex != -1) ? playList.get('items')[playList.get('selectedIndex')].get('player') : this.getActivePlayerWithViewer(this.MainViewer); if(currentPlayer) { mediaDispatcher = this.getMediaFromPlayer(currentPlayer); } } var playListDispatcher = mediaDispatcher ? this.getPlayListWithMedia(mediaDispatcher, true) : undefined; if(!playListDispatcher){ playList.set('selectedIndex', index); return; } var indexDispatcher = playListDispatcher.get('selectedIndex'); if(playList.get('selectedIndex') == index || indexDispatcher == -1){ return; } var item = playList.get('items')[index]; var itemDispatcher = playListDispatcher.get('items')[indexDispatcher]; var player = item.get('player'); var viewerArea = player.get('viewerArea'); var viewerVisibility = viewerArea.get('visible'); var sameViewerArea = viewerArea == itemDispatcher.get('player').get('viewerArea'); if(sameViewerArea){ if(playList != playListDispatcher){ playListDispatcher.set('selectedIndex', -1); playListDispatcher.bind('change', changeFunction, this); } } else{ viewerArea.set('visible', true); } var panoramaSequenceIndex = -1; var panoramaSequence = undefined; var camera = itemDispatcher.get('camera'); if(camera){ panoramaSequence = camera.get('initialSequence'); if(panoramaSequence) { panoramaSequenceIndex = panoramaSequence.get('movementIndex'); } } playList.set('selectedIndex', index); var buttons = []; var addButtons = function(property){ var value = player.get(property); if(value == undefined) return; if(Array.isArray(value)) buttons = buttons.concat(value); else buttons.push(value); }; addButtons('buttonStop'); for(var i = 0; i<buttons.length; ++i) { buttons[i].bind('click', disposeCallback, this); } if(player != itemDispatcher.get('player') || !mediaDispatcherByParam){ item.bind('begin', onBeginFunction, self); } this.executeFunctionWhenChange(playList, index, disposeCallback); },
  "showPopupPanoramaOverlay": function(popupPanoramaOverlay, closeButtonProperties, imageHD, toggleImage, toggleImageHD, autoCloseMilliSeconds, audio, stopBackgroundAudio){  var self = this; this.MainViewer.set('toolTipEnabled', false); var cardboardEnabled = this.isCardboardViewMode(); if(!cardboardEnabled) { var zoomImage = this.zoomImagePopupPanorama; var showDuration = popupPanoramaOverlay.get('showDuration'); var hideDuration = popupPanoramaOverlay.get('hideDuration'); var playersPaused = this.pauseCurrentPlayers(audio == null || !stopBackgroundAudio); var popupMaxWidthBackup = popupPanoramaOverlay.get('popupMaxWidth'); var popupMaxHeightBackup = popupPanoramaOverlay.get('popupMaxHeight'); var showEndFunction = function() { var loadedFunction = function(){ if(!self.isCardboardViewMode()) popupPanoramaOverlay.set('visible', false); }; popupPanoramaOverlay.unbind('showEnd', showEndFunction, self); popupPanoramaOverlay.set('showDuration', 1); popupPanoramaOverlay.set('hideDuration', 1); self.showPopupImage(imageHD, toggleImageHD, popupPanoramaOverlay.get('popupMaxWidth'), popupPanoramaOverlay.get('popupMaxHeight'), null, null, closeButtonProperties, autoCloseMilliSeconds, audio, stopBackgroundAudio, loadedFunction, hideFunction); }; var hideFunction = function() { var restoreShowDurationFunction = function(){ popupPanoramaOverlay.unbind('showEnd', restoreShowDurationFunction, self); popupPanoramaOverlay.set('visible', false); popupPanoramaOverlay.set('showDuration', showDuration); popupPanoramaOverlay.set('popupMaxWidth', popupMaxWidthBackup); popupPanoramaOverlay.set('popupMaxHeight', popupMaxHeightBackup); }; self.resumePlayers(playersPaused, audio == null || !stopBackgroundAudio); var currentWidth = zoomImage.get('imageWidth'); var currentHeight = zoomImage.get('imageHeight'); popupPanoramaOverlay.bind('showEnd', restoreShowDurationFunction, self, true); popupPanoramaOverlay.set('showDuration', 1); popupPanoramaOverlay.set('hideDuration', hideDuration); popupPanoramaOverlay.set('popupMaxWidth', currentWidth); popupPanoramaOverlay.set('popupMaxHeight', currentHeight); if(popupPanoramaOverlay.get('visible')) restoreShowDurationFunction(); else popupPanoramaOverlay.set('visible', true); self.MainViewer.set('toolTipEnabled', true); }; if(!imageHD){ imageHD = popupPanoramaOverlay.get('image'); } if(!toggleImageHD && toggleImage){ toggleImageHD = toggleImage; } popupPanoramaOverlay.bind('showEnd', showEndFunction, this, true); } else { var hideEndFunction = function() { self.resumePlayers(playersPaused, audio == null || stopBackgroundAudio); if(audio){ if(stopBackgroundAudio){ self.resumeGlobalAudios(); } self.stopGlobalAudio(audio); } popupPanoramaOverlay.unbind('hideEnd', hideEndFunction, self); self.MainViewer.set('toolTipEnabled', true); }; var playersPaused = this.pauseCurrentPlayers(audio == null || !stopBackgroundAudio); if(audio){ if(stopBackgroundAudio){ this.pauseGlobalAudios(); } this.playGlobalAudio(audio); } popupPanoramaOverlay.bind('hideEnd', hideEndFunction, this, true); } popupPanoramaOverlay.set('visible', true); },
  "pauseGlobalAudio": function(audio){  var audios = window.currentGlobalAudios; if(audios){ audio = audios[audio.get('id')]; } if(audio.get('state') == 'playing') audio.pause(); },
  "syncPlaylists": function(playLists){  var changeToMedia = function(media, playListDispatched){ for(var i = 0, count = playLists.length; i<count; ++i){ var playList = playLists[i]; if(playList != playListDispatched){ var items = playList.get('items'); for(var j = 0, countJ = items.length; j<countJ; ++j){ if(items[j].get('media') == media){ if(playList.get('selectedIndex') != j){ playList.set('selectedIndex', j); } break; } } } } }; var changeFunction = function(event){ var playListDispatched = event.source; var selectedIndex = playListDispatched.get('selectedIndex'); if(selectedIndex < 0) return; var media = playListDispatched.get('items')[selectedIndex].get('media'); changeToMedia(media, playListDispatched); }; var mapPlayerChangeFunction = function(event){ var panoramaMapLocation = event.source.get('panoramaMapLocation'); if(panoramaMapLocation){ var map = panoramaMapLocation.get('map'); changeToMedia(map); } }; for(var i = 0, count = playLists.length; i<count; ++i){ playLists[i].bind('change', changeFunction, this); } var mapPlayers = this.getByClassName('MapPlayer'); for(var i = 0, count = mapPlayers.length; i<count; ++i){ mapPlayers[i].bind('panoramaMapLocation_change', mapPlayerChangeFunction, this); } },
  "pauseCurrentPlayers": function(onlyPauseCameraIfPanorama){  var players = this.getCurrentPlayers(); var i = players.length; while(i-- > 0){ var player = players[i]; if(player.get('state') == 'playing') { if(onlyPauseCameraIfPanorama && player.get('class') == 'PanoramaPlayer' && typeof player.get('video') === 'undefined'){ player.pauseCamera(); } else { player.pause(); } } else { players.splice(i, 1); } } return players; },
  "getMediaByName": function(name){  var list = this.getByClassName('Media'); for(var i = 0, count = list.length; i<count; ++i){ var media = list[i]; if((media.get('class') == 'Audio' && media.get('data').label == name) || media.get('label') == name){ return media; } } return undefined; },
  "stopGlobalAudio": function(audio){  var audios = window.currentGlobalAudios; if(audios){ audio = audios[audio.get('id')]; if(audio){ delete audios[audio.get('id')]; if(Object.keys(audios).length == 0){ window.currentGlobalAudios = undefined; } } } if(audio) audio.stop(); },
  "getPanoramaOverlayByName": function(panorama, name){  var overlays = this.getOverlays(panorama); for(var i = 0, count = overlays.length; i<count; ++i){ var overlay = overlays[i]; var data = overlay.get('data'); if(data != undefined && data.label == name){ return overlay; } } return undefined; },
  "existsKey": function(key){  return key in window; },
  "openLink": function(url, name){  if(url == location.href) { return; } var isElectron = (window && window.process && window.process.versions && window.process.versions['electron']) || (navigator && navigator.userAgent && navigator.userAgent.indexOf('Electron') >= 0); if (name == '_blank' && isElectron) { if (url.startsWith('/')) { var r = window.location.href.split('/'); r.pop(); url = r.join('/') + url; } var extension = url.split('.').pop().toLowerCase(); if(extension != 'pdf' || url.startsWith('file://')) { var shell = window.require('electron').shell; shell.openExternal(url); } else { window.open(url, name); } } else if(isElectron && (name == '_top' || name == '_self')) { window.location = url; } else { var newWindow = window.open(url, name); newWindow.focus(); } },
  "isCardboardViewMode": function(){  var players = this.getByClassName('PanoramaPlayer'); return players.length > 0 && players[0].get('viewMode') == 'cardboard'; }
 },
 "scrollBarColor": "#000000",
 "data": {
  "name": "Player435"
 },
 "mouseWheelEnabled": true,
 "shadow": false,
 "downloadEnabled": false,
 "defaultVRPointer": "laser",
 "gap": 10
};

    
    function HistoryData(playList) {
        this.playList = playList;
        this.list = [];
        this.pointer = -1;
    }

    HistoryData.prototype.add = function(index){
        if(this.pointer < this.list.length && this.list[this.pointer] == index) {
            return;
        }
        ++this.pointer;
        this.list.splice(this.pointer, this.list.length - this.pointer, index);
    };

    HistoryData.prototype.back = function(){
        if(!this.canBack()) return;
        this.playList.set('selectedIndex', this.list[--this.pointer]);
    };

    HistoryData.prototype.forward = function(){
        if(!this.canForward()) return;
        this.playList.set('selectedIndex', this.list[++this.pointer]);
    };

    HistoryData.prototype.canBack = function(){
        return this.pointer > 0;
    };

    HistoryData.prototype.canForward = function(){
        return this.pointer >= 0 && this.pointer < this.list.length-1;
    };
    //

    if(script.data == undefined)
        script.data = {};
    script.data["history"] = {};    //playListID -> HistoryData

    TDV.PlayerAPI.defineScript(script);
})();
