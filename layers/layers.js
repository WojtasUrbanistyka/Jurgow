var wms_layers = [];


    var projection_Ortofotomapastandardowa_0 = ol.proj.get('EPSG:3857');
    var projectionExtent_Ortofotomapastandardowa_0 = projection_Ortofotomapastandardowa_0.getExtent();
    var size_Ortofotomapastandardowa_0 = ol.extent.getWidth(projectionExtent_Ortofotomapastandardowa_0) / 256;
    var resolutions_Ortofotomapastandardowa_0 = new Array(14);
    var matrixIds_Ortofotomapastandardowa_0 = new Array(14);
    for (var z = 0; z < 14; ++z) {
        // generate resolutions and matrixIds arrays for this WMTS
        resolutions_Ortofotomapastandardowa_0[z] = size_Ortofotomapastandardowa_0 / Math.pow(2, z);
        matrixIds_Ortofotomapastandardowa_0[z] = z;
    }
    var lyr_Ortofotomapastandardowa_0 = new ol.layer.Tile({
                            source: new ol.source.WMTS(({
                                url: "https://mapy.geoportal.gov.pl/wss/service/PZGIK/ORTO/WMTS/StandardResolution?service=WMTS&request=getCapabilities",
                                attributions: ' ',
                                "layer": "ORTOFOTOMAPA",
                                "TILED": "true",
             matrixSet: 'EPSG:3857',
             format: 'image/jpeg',
              projection: projection_Ortofotomapastandardowa_0,
              tileGrid: new ol.tilegrid.WMTS({
                origin: ol.extent.getTopLeft(projectionExtent_Ortofotomapastandardowa_0),
                resolutions: resolutions_Ortofotomapastandardowa_0,
                matrixIds: matrixIds_Ortofotomapastandardowa_0
              }),
              style: 'default',
              wrapX: true,
                                "VERSION": "1.0.0",
                            })),
                            title: 'Ortofotomapa standardowa',
                            opacity: 1.0,
                            
                            
                          });

        var lyr_Googlesatelite_1 = new ol.layer.Tile({
            'title': 'Google satelite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://www.google.cn/maps/vt?lyrs=s@189&gl=cn&x={x}&y={y}&z={z}'
            })
        });
var format_aaaaa_2 = new ol.format.GeoJSON();
var features_aaaaa_2 = format_aaaaa_2.readFeatures(json_aaaaa_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_aaaaa_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_aaaaa_2.addFeatures(features_aaaaa_2);
var lyr_aaaaa_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_aaaaa_2, 
                style: style_aaaaa_2,
                popuplayertitle: 'aaaaa',
                interactive: true,
                title: '<img src="styles/legend/aaaaa_2.png" /> aaaaa'
            });

lyr_Ortofotomapastandardowa_0.setVisible(true);lyr_Googlesatelite_1.setVisible(true);lyr_aaaaa_2.setVisible(true);
var layersList = [lyr_Ortofotomapastandardowa_0,lyr_Googlesatelite_1,lyr_aaaaa_2];
lyr_aaaaa_2.set('fieldAliases', {'id': 'id', 'wsss': 'wsss', 'dddd': 'dddd', });
lyr_aaaaa_2.set('fieldImages', {'id': 'TextEdit', 'wsss': 'TextEdit', 'dddd': 'TextEdit', });
lyr_aaaaa_2.set('fieldLabels', {'id': 'hidden field', 'wsss': 'no label', 'dddd': 'no label', });
lyr_aaaaa_2.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});