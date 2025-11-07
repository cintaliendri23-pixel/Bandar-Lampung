var wms_layers = [];


        var lyr_OSMStandard_0 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' &nbsp &middot; <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'http://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_RBI50K_KOTABANDARLAMPUNG_KUGI50_20221231ADMINISTRASI_AR_KABKOTA_1 = new ol.format.GeoJSON();
var features_RBI50K_KOTABANDARLAMPUNG_KUGI50_20221231ADMINISTRASI_AR_KABKOTA_1 = format_RBI50K_KOTABANDARLAMPUNG_KUGI50_20221231ADMINISTRASI_AR_KABKOTA_1.readFeatures(json_RBI50K_KOTABANDARLAMPUNG_KUGI50_20221231ADMINISTRASI_AR_KABKOTA_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_RBI50K_KOTABANDARLAMPUNG_KUGI50_20221231ADMINISTRASI_AR_KABKOTA_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_RBI50K_KOTABANDARLAMPUNG_KUGI50_20221231ADMINISTRASI_AR_KABKOTA_1.addFeatures(features_RBI50K_KOTABANDARLAMPUNG_KUGI50_20221231ADMINISTRASI_AR_KABKOTA_1);
var lyr_RBI50K_KOTABANDARLAMPUNG_KUGI50_20221231ADMINISTRASI_AR_KABKOTA_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_RBI50K_KOTABANDARLAMPUNG_KUGI50_20221231ADMINISTRASI_AR_KABKOTA_1, 
                style: style_RBI50K_KOTABANDARLAMPUNG_KUGI50_20221231ADMINISTRASI_AR_KABKOTA_1,
                popuplayertitle: 'RBI50K_KOTABANDARLAMPUNG_KUGI50_20221231 — ADMINISTRASI_AR_KABKOTA',
                interactive: true,
                title: '<img src="styles/legend/RBI50K_KOTABANDARLAMPUNG_KUGI50_20221231ADMINISTRASI_AR_KABKOTA_1.png" /> RBI50K_KOTABANDARLAMPUNG_KUGI50_20221231 — ADMINISTRASI_AR_KABKOTA'
            });
var format_CobaAdminstrs_2 = new ol.format.GeoJSON();
var features_CobaAdminstrs_2 = format_CobaAdminstrs_2.readFeatures(json_CobaAdminstrs_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_CobaAdminstrs_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_CobaAdminstrs_2.addFeatures(features_CobaAdminstrs_2);
var lyr_CobaAdminstrs_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_CobaAdminstrs_2, 
                style: style_CobaAdminstrs_2,
                popuplayertitle: 'CobaAdminstrs',
                interactive: true,
    title: 'CobaAdminstrs<br />\
    <img src="styles/legend/CobaAdminstrs_2_0.png" /> Rendah<br />\
    <img src="styles/legend/CobaAdminstrs_2_1.png" /> Sedang<br />\
    <img src="styles/legend/CobaAdminstrs_2_2.png" /> Tinggi<br />' });
var format_RBI50K_KOTABANDARLAMPUNG_KUGI50_20221231DANAU_AR_50K_3 = new ol.format.GeoJSON();
var features_RBI50K_KOTABANDARLAMPUNG_KUGI50_20221231DANAU_AR_50K_3 = format_RBI50K_KOTABANDARLAMPUNG_KUGI50_20221231DANAU_AR_50K_3.readFeatures(json_RBI50K_KOTABANDARLAMPUNG_KUGI50_20221231DANAU_AR_50K_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_RBI50K_KOTABANDARLAMPUNG_KUGI50_20221231DANAU_AR_50K_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_RBI50K_KOTABANDARLAMPUNG_KUGI50_20221231DANAU_AR_50K_3.addFeatures(features_RBI50K_KOTABANDARLAMPUNG_KUGI50_20221231DANAU_AR_50K_3);
var lyr_RBI50K_KOTABANDARLAMPUNG_KUGI50_20221231DANAU_AR_50K_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_RBI50K_KOTABANDARLAMPUNG_KUGI50_20221231DANAU_AR_50K_3, 
                style: style_RBI50K_KOTABANDARLAMPUNG_KUGI50_20221231DANAU_AR_50K_3,
                popuplayertitle: 'RBI50K_KOTABANDARLAMPUNG_KUGI50_20221231 — DANAU_AR_50K',
                interactive: true,
                title: '<img src="styles/legend/RBI50K_KOTABANDARLAMPUNG_KUGI50_20221231DANAU_AR_50K_3.png" /> RBI50K_KOTABANDARLAMPUNG_KUGI50_20221231 — DANAU_AR_50K'
            });
var format_RBI50K_KOTABANDARLAMPUNG_KUGI50_20221231PESISIR_AR_50K_4 = new ol.format.GeoJSON();
var features_RBI50K_KOTABANDARLAMPUNG_KUGI50_20221231PESISIR_AR_50K_4 = format_RBI50K_KOTABANDARLAMPUNG_KUGI50_20221231PESISIR_AR_50K_4.readFeatures(json_RBI50K_KOTABANDARLAMPUNG_KUGI50_20221231PESISIR_AR_50K_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_RBI50K_KOTABANDARLAMPUNG_KUGI50_20221231PESISIR_AR_50K_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_RBI50K_KOTABANDARLAMPUNG_KUGI50_20221231PESISIR_AR_50K_4.addFeatures(features_RBI50K_KOTABANDARLAMPUNG_KUGI50_20221231PESISIR_AR_50K_4);
var lyr_RBI50K_KOTABANDARLAMPUNG_KUGI50_20221231PESISIR_AR_50K_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_RBI50K_KOTABANDARLAMPUNG_KUGI50_20221231PESISIR_AR_50K_4, 
                style: style_RBI50K_KOTABANDARLAMPUNG_KUGI50_20221231PESISIR_AR_50K_4,
                popuplayertitle: 'RBI50K_KOTABANDARLAMPUNG_KUGI50_20221231 — PESISIR_AR_50K',
                interactive: true,
                title: '<img src="styles/legend/RBI50K_KOTABANDARLAMPUNG_KUGI50_20221231PESISIR_AR_50K_4.png" /> RBI50K_KOTABANDARLAMPUNG_KUGI50_20221231 — PESISIR_AR_50K'
            });
var format_RBI50K_KOTABANDARLAMPUNG_KUGI50_20221231TAMBAK_AR_50K_5 = new ol.format.GeoJSON();
var features_RBI50K_KOTABANDARLAMPUNG_KUGI50_20221231TAMBAK_AR_50K_5 = format_RBI50K_KOTABANDARLAMPUNG_KUGI50_20221231TAMBAK_AR_50K_5.readFeatures(json_RBI50K_KOTABANDARLAMPUNG_KUGI50_20221231TAMBAK_AR_50K_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_RBI50K_KOTABANDARLAMPUNG_KUGI50_20221231TAMBAK_AR_50K_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_RBI50K_KOTABANDARLAMPUNG_KUGI50_20221231TAMBAK_AR_50K_5.addFeatures(features_RBI50K_KOTABANDARLAMPUNG_KUGI50_20221231TAMBAK_AR_50K_5);
var lyr_RBI50K_KOTABANDARLAMPUNG_KUGI50_20221231TAMBAK_AR_50K_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_RBI50K_KOTABANDARLAMPUNG_KUGI50_20221231TAMBAK_AR_50K_5, 
                style: style_RBI50K_KOTABANDARLAMPUNG_KUGI50_20221231TAMBAK_AR_50K_5,
                popuplayertitle: 'RBI50K_KOTABANDARLAMPUNG_KUGI50_20221231 — TAMBAK_AR_50K',
                interactive: true,
                title: '<img src="styles/legend/RBI50K_KOTABANDARLAMPUNG_KUGI50_20221231TAMBAK_AR_50K_5.png" /> RBI50K_KOTABANDARLAMPUNG_KUGI50_20221231 — TAMBAK_AR_50K'
            });
var format_RBI50K_KOTABANDARLAMPUNG_KUGI50_20221231DERMAGA_AR_50K_6 = new ol.format.GeoJSON();
var features_RBI50K_KOTABANDARLAMPUNG_KUGI50_20221231DERMAGA_AR_50K_6 = format_RBI50K_KOTABANDARLAMPUNG_KUGI50_20221231DERMAGA_AR_50K_6.readFeatures(json_RBI50K_KOTABANDARLAMPUNG_KUGI50_20221231DERMAGA_AR_50K_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_RBI50K_KOTABANDARLAMPUNG_KUGI50_20221231DERMAGA_AR_50K_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_RBI50K_KOTABANDARLAMPUNG_KUGI50_20221231DERMAGA_AR_50K_6.addFeatures(features_RBI50K_KOTABANDARLAMPUNG_KUGI50_20221231DERMAGA_AR_50K_6);
var lyr_RBI50K_KOTABANDARLAMPUNG_KUGI50_20221231DERMAGA_AR_50K_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_RBI50K_KOTABANDARLAMPUNG_KUGI50_20221231DERMAGA_AR_50K_6, 
                style: style_RBI50K_KOTABANDARLAMPUNG_KUGI50_20221231DERMAGA_AR_50K_6,
                popuplayertitle: 'RBI50K_KOTABANDARLAMPUNG_KUGI50_20221231 — DERMAGA_AR_50K',
                interactive: true,
                title: '<img src="styles/legend/RBI50K_KOTABANDARLAMPUNG_KUGI50_20221231DERMAGA_AR_50K_6.png" /> RBI50K_KOTABANDARLAMPUNG_KUGI50_20221231 — DERMAGA_AR_50K'
            });
var format_RBI50K_KOTABANDARLAMPUNG_KUGI50_20221231PELABUHAN_AR_50K_7 = new ol.format.GeoJSON();
var features_RBI50K_KOTABANDARLAMPUNG_KUGI50_20221231PELABUHAN_AR_50K_7 = format_RBI50K_KOTABANDARLAMPUNG_KUGI50_20221231PELABUHAN_AR_50K_7.readFeatures(json_RBI50K_KOTABANDARLAMPUNG_KUGI50_20221231PELABUHAN_AR_50K_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_RBI50K_KOTABANDARLAMPUNG_KUGI50_20221231PELABUHAN_AR_50K_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_RBI50K_KOTABANDARLAMPUNG_KUGI50_20221231PELABUHAN_AR_50K_7.addFeatures(features_RBI50K_KOTABANDARLAMPUNG_KUGI50_20221231PELABUHAN_AR_50K_7);
var lyr_RBI50K_KOTABANDARLAMPUNG_KUGI50_20221231PELABUHAN_AR_50K_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_RBI50K_KOTABANDARLAMPUNG_KUGI50_20221231PELABUHAN_AR_50K_7, 
                style: style_RBI50K_KOTABANDARLAMPUNG_KUGI50_20221231PELABUHAN_AR_50K_7,
                popuplayertitle: 'RBI50K_KOTABANDARLAMPUNG_KUGI50_20221231 — PELABUHAN_AR_50K',
                interactive: true,
                title: '<img src="styles/legend/RBI50K_KOTABANDARLAMPUNG_KUGI50_20221231PELABUHAN_AR_50K_7.png" /> RBI50K_KOTABANDARLAMPUNG_KUGI50_20221231 — PELABUHAN_AR_50K'
            });
var format_RBI50K_KOTABANDARLAMPUNG_KUGI50_20221231HUTANLAHANRENDAH_AR_50K_8 = new ol.format.GeoJSON();
var features_RBI50K_KOTABANDARLAMPUNG_KUGI50_20221231HUTANLAHANRENDAH_AR_50K_8 = format_RBI50K_KOTABANDARLAMPUNG_KUGI50_20221231HUTANLAHANRENDAH_AR_50K_8.readFeatures(json_RBI50K_KOTABANDARLAMPUNG_KUGI50_20221231HUTANLAHANRENDAH_AR_50K_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_RBI50K_KOTABANDARLAMPUNG_KUGI50_20221231HUTANLAHANRENDAH_AR_50K_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_RBI50K_KOTABANDARLAMPUNG_KUGI50_20221231HUTANLAHANRENDAH_AR_50K_8.addFeatures(features_RBI50K_KOTABANDARLAMPUNG_KUGI50_20221231HUTANLAHANRENDAH_AR_50K_8);
var lyr_RBI50K_KOTABANDARLAMPUNG_KUGI50_20221231HUTANLAHANRENDAH_AR_50K_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_RBI50K_KOTABANDARLAMPUNG_KUGI50_20221231HUTANLAHANRENDAH_AR_50K_8, 
                style: style_RBI50K_KOTABANDARLAMPUNG_KUGI50_20221231HUTANLAHANRENDAH_AR_50K_8,
                popuplayertitle: 'RBI50K_KOTABANDARLAMPUNG_KUGI50_20221231 — HUTANLAHANRENDAH_AR_50K',
                interactive: true,
                title: '<img src="styles/legend/RBI50K_KOTABANDARLAMPUNG_KUGI50_20221231HUTANLAHANRENDAH_AR_50K_8.png" /> RBI50K_KOTABANDARLAMPUNG_KUGI50_20221231 — HUTANLAHANRENDAH_AR_50K'
            });
var format_RBI50K_KOTABANDARLAMPUNG_KUGI50_20221231GARISPANTAI_LN_50K_9 = new ol.format.GeoJSON();
var features_RBI50K_KOTABANDARLAMPUNG_KUGI50_20221231GARISPANTAI_LN_50K_9 = format_RBI50K_KOTABANDARLAMPUNG_KUGI50_20221231GARISPANTAI_LN_50K_9.readFeatures(json_RBI50K_KOTABANDARLAMPUNG_KUGI50_20221231GARISPANTAI_LN_50K_9, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_RBI50K_KOTABANDARLAMPUNG_KUGI50_20221231GARISPANTAI_LN_50K_9 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_RBI50K_KOTABANDARLAMPUNG_KUGI50_20221231GARISPANTAI_LN_50K_9.addFeatures(features_RBI50K_KOTABANDARLAMPUNG_KUGI50_20221231GARISPANTAI_LN_50K_9);
var lyr_RBI50K_KOTABANDARLAMPUNG_KUGI50_20221231GARISPANTAI_LN_50K_9 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_RBI50K_KOTABANDARLAMPUNG_KUGI50_20221231GARISPANTAI_LN_50K_9, 
                style: style_RBI50K_KOTABANDARLAMPUNG_KUGI50_20221231GARISPANTAI_LN_50K_9,
                popuplayertitle: 'RBI50K_KOTABANDARLAMPUNG_KUGI50_20221231 — GARISPANTAI_LN_50K',
                interactive: true,
                title: '<img src="styles/legend/RBI50K_KOTABANDARLAMPUNG_KUGI50_20221231GARISPANTAI_LN_50K_9.png" /> RBI50K_KOTABANDARLAMPUNG_KUGI50_20221231 — GARISPANTAI_LN_50K'
            });
var format_RBI50K_KOTABANDARLAMPUNG_KUGI50_20221231SUNGAI_LN_50K_10 = new ol.format.GeoJSON();
var features_RBI50K_KOTABANDARLAMPUNG_KUGI50_20221231SUNGAI_LN_50K_10 = format_RBI50K_KOTABANDARLAMPUNG_KUGI50_20221231SUNGAI_LN_50K_10.readFeatures(json_RBI50K_KOTABANDARLAMPUNG_KUGI50_20221231SUNGAI_LN_50K_10, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_RBI50K_KOTABANDARLAMPUNG_KUGI50_20221231SUNGAI_LN_50K_10 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_RBI50K_KOTABANDARLAMPUNG_KUGI50_20221231SUNGAI_LN_50K_10.addFeatures(features_RBI50K_KOTABANDARLAMPUNG_KUGI50_20221231SUNGAI_LN_50K_10);
var lyr_RBI50K_KOTABANDARLAMPUNG_KUGI50_20221231SUNGAI_LN_50K_10 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_RBI50K_KOTABANDARLAMPUNG_KUGI50_20221231SUNGAI_LN_50K_10, 
                style: style_RBI50K_KOTABANDARLAMPUNG_KUGI50_20221231SUNGAI_LN_50K_10,
                popuplayertitle: 'RBI50K_KOTABANDARLAMPUNG_KUGI50_20221231 — SUNGAI_LN_50K',
                interactive: true,
                title: '<img src="styles/legend/RBI50K_KOTABANDARLAMPUNG_KUGI50_20221231SUNGAI_LN_50K_10.png" /> RBI50K_KOTABANDARLAMPUNG_KUGI50_20221231 — SUNGAI_LN_50K'
            });
var format_RBI50K_KOTABANDARLAMPUNG_KUGI50_20221231LAUT_AR_50K_exBabel_11 = new ol.format.GeoJSON();
var features_RBI50K_KOTABANDARLAMPUNG_KUGI50_20221231LAUT_AR_50K_exBabel_11 = format_RBI50K_KOTABANDARLAMPUNG_KUGI50_20221231LAUT_AR_50K_exBabel_11.readFeatures(json_RBI50K_KOTABANDARLAMPUNG_KUGI50_20221231LAUT_AR_50K_exBabel_11, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_RBI50K_KOTABANDARLAMPUNG_KUGI50_20221231LAUT_AR_50K_exBabel_11 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_RBI50K_KOTABANDARLAMPUNG_KUGI50_20221231LAUT_AR_50K_exBabel_11.addFeatures(features_RBI50K_KOTABANDARLAMPUNG_KUGI50_20221231LAUT_AR_50K_exBabel_11);
var lyr_RBI50K_KOTABANDARLAMPUNG_KUGI50_20221231LAUT_AR_50K_exBabel_11 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_RBI50K_KOTABANDARLAMPUNG_KUGI50_20221231LAUT_AR_50K_exBabel_11, 
                style: style_RBI50K_KOTABANDARLAMPUNG_KUGI50_20221231LAUT_AR_50K_exBabel_11,
                popuplayertitle: 'RBI50K_KOTABANDARLAMPUNG_KUGI50_20221231 — LAUT_AR_50K_exBabel',
                interactive: true,
                title: '<img src="styles/legend/RBI50K_KOTABANDARLAMPUNG_KUGI50_20221231LAUT_AR_50K_exBabel_11.png" /> RBI50K_KOTABANDARLAMPUNG_KUGI50_20221231 — LAUT_AR_50K_exBabel'
            });

lyr_OSMStandard_0.setVisible(true);lyr_RBI50K_KOTABANDARLAMPUNG_KUGI50_20221231ADMINISTRASI_AR_KABKOTA_1.setVisible(true);lyr_CobaAdminstrs_2.setVisible(true);lyr_RBI50K_KOTABANDARLAMPUNG_KUGI50_20221231DANAU_AR_50K_3.setVisible(true);lyr_RBI50K_KOTABANDARLAMPUNG_KUGI50_20221231PESISIR_AR_50K_4.setVisible(true);lyr_RBI50K_KOTABANDARLAMPUNG_KUGI50_20221231TAMBAK_AR_50K_5.setVisible(true);lyr_RBI50K_KOTABANDARLAMPUNG_KUGI50_20221231DERMAGA_AR_50K_6.setVisible(true);lyr_RBI50K_KOTABANDARLAMPUNG_KUGI50_20221231PELABUHAN_AR_50K_7.setVisible(true);lyr_RBI50K_KOTABANDARLAMPUNG_KUGI50_20221231HUTANLAHANRENDAH_AR_50K_8.setVisible(true);lyr_RBI50K_KOTABANDARLAMPUNG_KUGI50_20221231GARISPANTAI_LN_50K_9.setVisible(true);lyr_RBI50K_KOTABANDARLAMPUNG_KUGI50_20221231SUNGAI_LN_50K_10.setVisible(true);lyr_RBI50K_KOTABANDARLAMPUNG_KUGI50_20221231LAUT_AR_50K_exBabel_11.setVisible(true);
var layersList = [lyr_OSMStandard_0,lyr_RBI50K_KOTABANDARLAMPUNG_KUGI50_20221231ADMINISTRASI_AR_KABKOTA_1,lyr_CobaAdminstrs_2,lyr_RBI50K_KOTABANDARLAMPUNG_KUGI50_20221231DANAU_AR_50K_3,lyr_RBI50K_KOTABANDARLAMPUNG_KUGI50_20221231PESISIR_AR_50K_4,lyr_RBI50K_KOTABANDARLAMPUNG_KUGI50_20221231TAMBAK_AR_50K_5,lyr_RBI50K_KOTABANDARLAMPUNG_KUGI50_20221231DERMAGA_AR_50K_6,lyr_RBI50K_KOTABANDARLAMPUNG_KUGI50_20221231PELABUHAN_AR_50K_7,lyr_RBI50K_KOTABANDARLAMPUNG_KUGI50_20221231HUTANLAHANRENDAH_AR_50K_8,lyr_RBI50K_KOTABANDARLAMPUNG_KUGI50_20221231GARISPANTAI_LN_50K_9,lyr_RBI50K_KOTABANDARLAMPUNG_KUGI50_20221231SUNGAI_LN_50K_10,lyr_RBI50K_KOTABANDARLAMPUNG_KUGI50_20221231LAUT_AR_50K_exBabel_11];
lyr_RBI50K_KOTABANDARLAMPUNG_KUGI50_20221231ADMINISTRASI_AR_KABKOTA_1.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'NAMOBJ': 'Nama Objek', 'FCODE': 'Feature Code', 'REMARK': 'Catatan', 'METADATA': 'METADATA', 'SRS_ID': 'Spatial Reference Spatial Identifier', 'KDBBPS': 'Kode BPS Kabupaten/Kota', 'KDCBPS': 'Kode BPS Kecamatan/Distrik', 'KDCPUM': 'Kode PUM Kecamatan/Distrik', 'KDEBPS': 'Kode BPS Kelurahan/Desa', 'KDEPUM': 'Kode PUM Kelurahan/Desa', 'KDPBPS': 'Kode BPS Provinsi', 'KDPKAB': 'Kode PUM Kabupaten/Kota', 'KDPPUM': 'Kode PUM Provinsi', 'LUASWH': 'Luas Wilayah Menurut Peraturan (HA)', 'TIPADM': 'Tipe Administrasi', 'WADMKC': 'Nama wilayah administrasi Kecamatan atau Distrik', 'WADMKD': 'Nama wilayah administrasi Kelurahan atau Desa', 'WADMKK': 'Nama wilayah administrasi Kebupaten/ Kota', 'WADMPR': 'Nama wilayah administrasi Propinsi', 'WIADKC': 'Nama wilayah induk administrasi Kecamatan/Distrik', 'WIADKK': 'Nama wilayah induk administrasi Kebupaten/ Kota', 'WIADPR': 'Nama wilayah induk administrasi Propinsi', 'WIADKD': 'Nama wilayah induk administrasi Kelurahan/Desa 
', 'SHAPE_Length': 'SHAPE_Length', 'SHAPE_Area': 'SHAPE_Area', '-Field1': '-Field1', '-Field2': '-Field2', '-Field3': '-Field3', '-Field4': '-Field4', '-Field5': '-Field5', '-Field6': '-Field6', });
lyr_CobaAdminstrs_2.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'NAMOBJ': 'NAMOBJ', 'FCODE': 'FCODE', 'REMARK': 'REMARK', 'METADATA': 'METADATA', 'SRS_ID': 'SRS_ID', 'KDBBPS': 'KDBBPS', 'KDCBPS': 'KDCBPS', 'KDCPUM': 'KDCPUM', 'KDEBPS': 'KDEBPS', 'KDEPUM': 'KDEPUM', 'KDPBPS': 'KDPBPS', 'KDPKAB': 'KDPKAB', 'KDPPUM': 'KDPPUM', 'LUASWH': 'LUASWH', 'TIPADM': 'TIPADM', 'WADMKC': 'WADMKC', 'WADMKD': 'WADMKD', 'WADMKK': 'WADMKK', 'WADMPR': 'WADMPR', 'WIADKC': 'WIADKC', 'WIADKK': 'WIADKK', 'WIADPR': 'WIADPR', 'WIADKD': 'WIADKD', 'SHAPE_Leng': 'SHAPE_Leng', 'SHAPE_Area': 'SHAPE_Area', '-Field1': '-Field1', '-Field2': '-Field2', '-Field3': '-Field3', '-Field4': '-Field4', '-Field5': '-Field5', '-Field6': '-Field6', });
lyr_RBI50K_KOTABANDARLAMPUNG_KUGI50_20221231DANAU_AR_50K_3.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'NAMOBJ': 'Nama Objek', 'FCODE': 'Feature Code', 'REMARK': 'Catatan', 'METADATA': 'METADATA', 'SRS_ID': 'Spatial Reference Spatial Identifier', 'CRH': 'Curah Hujan', 'FNGAIR': 'Manfaat Air', 'OTODAN': 'OTODAN', 'QUAAR': 'Kualitas Air', 'SDN': 'Sedimentasi', 'TIPTYP': 'Jenis Danau', 'VLCSDN': 'VLCSDN', 'VOLTAP': 'Volume Tampung', 'DTA': 'Daerah Tangkapan Air
', 'KPTS': 'Kapasitas Layanan
', 'LAYER': 'LAYER', 'SHAPE_Length': 'SHAPE_Length', 'SHAPE_Area': 'SHAPE_Area', });
lyr_RBI50K_KOTABANDARLAMPUNG_KUGI50_20221231PESISIR_AR_50K_4.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'NAMOBJ': 'Nama Objek', 'FCODE': 'Feature Code', 'REMARK': 'Catatan', 'METADATA': 'METADATA', 'SRS_ID': 'Spatial Reference Spatial Identifier', 'TIPPSS': 'Tipe Pesisir', 'STAPSS': 'Status Erosi Pesisir
', 'LAYER': 'LAYER', 'SHAPE_Length': 'SHAPE_Length', 'SHAPE_Area': 'SHAPE_Area', });
lyr_RBI50K_KOTABANDARLAMPUNG_KUGI50_20221231TAMBAK_AR_50K_5.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'NAMOBJ': 'Nama Objek', 'FCODE': 'Feature Code', 'REMARK': 'Catatan', 'METADATA': 'METADATA', 'SRS_ID': 'Spatial Reference Spatial Identifier', 'KDTTMB': 'Komoditas Tambak
', 'PNGTMB': 'Penanganan Tambak
', 'LAYER': 'LAYER', 'SHAPE_Length': 'SHAPE_Length', 'SHAPE_Area': 'SHAPE_Area', });
lyr_RBI50K_KOTABANDARLAMPUNG_KUGI50_20221231DERMAGA_AR_50K_6.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'NAMOBJ': 'Nama Objek', 'FCODE': 'Feature Code', 'REMARK': 'Catatan', 'METADATA': 'METADATA', 'SRS_ID': 'Spatial Reference Spatial Identifier', 'FGSRDM': 'Fungsi Dermaga



', 'KSTDRM': 'Konstruksi
', 'OPERTR': 'Operator
', 'PMLDRM': 'Pemilik Dermaga
', 'STRDRM': 'Kekuatan Dermaga
', 'LAYER': 'LAYER', 'SHAPE_Length': 'SHAPE_Length', 'SHAPE_Area': 'SHAPE_Area', });
lyr_RBI50K_KOTABANDARLAMPUNG_KUGI50_20221231PELABUHAN_AR_50K_7.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'NAMOBJ': 'Nama Objek', 'FCODE': 'Feature Code', 'REMARK': 'Catatan', 'METADATA': 'METADATA', 'SRS_ID': 'Spatial Reference Spatial Identifier', 'ADMPEL': 'Manajemen Pelabuhan
', 'ALJPEL': 'Titik Berlabuh
', 'FGSPEL': 'Hierarki Peran dan Fungsi Pelabuhan', 'JNSPEL': 'Jenis Pelabuhan
', 'KLSPEL': 'Kegiatan Pelabuhan', 'KMNPEL': 'Kedalaman Minimal
', 'KMXPEL': 'Kedalaman Maksimal
', 'KODBPL': 'Kode Batas Wilayah Pelabuhan Laut
', 'KODPEL': 'Kode Batas Zona Pelabuhan
', 'KONKON': 'Kondisi Nilai
', 'LAMPEL': 'Lebar Gerbang Pelabuhan Laut
', 'NAMPEL': 'Nama Batas Wilayah Pelabuhan Laut
', 'PJAPEL': 'Panjang Gerbang Pelabuhan Laut
', 'SRPPEL': 'Status Pantai
', 'STPPEL': 'Status Penjaga
', 'DEEPAR': 'Area Pendalaman
', 'LAYER': 'LAYER', 'SHAPE_Length': 'SHAPE_Length', 'SHAPE_Area': 'SHAPE_Area', });
lyr_RBI50K_KOTABANDARLAMPUNG_KUGI50_20221231HUTANLAHANRENDAH_AR_50K_8.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'NAMOBJ': 'Nama Objek', 'FCODE': 'Feature Code', 'REMARK': 'Catatan', 'METADATA': 'METADATA', 'SRS_ID': 'Spatial Reference Spatial Identifier', 'TKTHLR': 'Tingkat Hutan Lahan Rendah', 'LAYER': 'LAYER', 'SHAPE_Length': 'SHAPE_Length', 'SHAPE_Area': 'SHAPE_Area', });
lyr_RBI50K_KOTABANDARLAMPUNG_KUGI50_20221231GARISPANTAI_LN_50K_9.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'NAMOBJ': 'Nama Objek', 'FCODE': 'Feature Code', 'REMARK': 'Catatan', 'METADATA': 'METADATA', 'SRS_ID': 'Spatial Reference System Identifier', 'DTMVER': 'Datum Vertikal', 'KARGPN': 'Karakteristik Garis Pantai
', 'TIPGPN': 'Tipe Garis Pantai
', 'KODGPN': 'KODGPN', 'SHAPE_Length': 'SHAPE_Length', });
lyr_RBI50K_KOTABANDARLAMPUNG_KUGI50_20221231SUNGAI_LN_50K_10.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'NAMOBJ': 'Nama Objek', 'FCODE': 'Feature Code', 'REMARK': 'Catatan', 'METADATA': 'METADATA', 'SRS_ID': 'Spatial Reference System Identifier', 'ADATGL': 'Keberadaan Tanggul
', 'DMAX': 'Kelerengan Rata-rata
', 'FNGAIR': 'Manfaat Air', 'JNSSNG': 'Tipe Sungai
', 'KLSSNG': 'Ordo Sungai
', 'LTKSGI': 'Letak Sungai
', 'NAMWS': 'Nama Wilayah Sungai
', 'STATUS': 'Status
', 'UKRSGI': 'Ukuran Sungai
', 'WMAX': 'Lebar Maksimum
', 'DBTMXS': 'Debit Maksimal Sungai', 'NAMDAS': 'NAMDAS', 'Keterangan': 'Keterangan', 'Panjang': 'Panjang', 'SHAPE_Length': 'SHAPE_Length', });
lyr_RBI50K_KOTABANDARLAMPUNG_KUGI50_20221231LAUT_AR_50K_exBabel_11.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'NAMOBJ': 'Nama Objek', 'FCODE': 'Feature Code', 'REMARK': 'Catatan', 'METADATA': 'METADATA', 'SRS_ID': 'Spatial Reference Spatial Identifier', 'JNSAIR': 'Jenis Perairan', 'LAYER': 'LAYER', 'SHAPE_Length': 'SHAPE_Length', 'SHAPE_Area': 'SHAPE_Area', });
lyr_RBI50K_KOTABANDARLAMPUNG_KUGI50_20221231ADMINISTRASI_AR_KABKOTA_1.set('fieldImages', {'OBJECTID': 'TextEdit', 'NAMOBJ': 'TextEdit', 'FCODE': 'TextEdit', 'REMARK': 'TextEdit', 'METADATA': 'TextEdit', 'SRS_ID': 'TextEdit', 'KDBBPS': 'TextEdit', 'KDCBPS': 'TextEdit', 'KDCPUM': 'TextEdit', 'KDEBPS': 'TextEdit', 'KDEPUM': 'TextEdit', 'KDPBPS': 'TextEdit', 'KDPKAB': 'TextEdit', 'KDPPUM': 'TextEdit', 'LUASWH': 'TextEdit', 'TIPADM': 'ValueMap', 'WADMKC': 'TextEdit', 'WADMKD': 'TextEdit', 'WADMKK': 'TextEdit', 'WADMPR': 'TextEdit', 'WIADKC': 'TextEdit', 'WIADKK': 'TextEdit', 'WIADPR': 'TextEdit', 'WIADKD': 'Range', 'SHAPE_Length': 'TextEdit', 'SHAPE_Area': 'TextEdit', '-Field1': 'TextEdit', '-Field2': 'TextEdit', '-Field3': 'TextEdit', '-Field4': 'TextEdit', '-Field5': 'TextEdit', '-Field6': 'TextEdit', });
lyr_CobaAdminstrs_2.set('fieldImages', {'OBJECTID': 'TextEdit', 'NAMOBJ': 'TextEdit', 'FCODE': 'TextEdit', 'REMARK': 'TextEdit', 'METADATA': 'TextEdit', 'SRS_ID': 'TextEdit', 'KDBBPS': 'TextEdit', 'KDCBPS': 'TextEdit', 'KDCPUM': 'TextEdit', 'KDEBPS': 'TextEdit', 'KDEPUM': 'TextEdit', 'KDPBPS': 'TextEdit', 'KDPKAB': 'TextEdit', 'KDPPUM': 'TextEdit', 'LUASWH': 'TextEdit', 'TIPADM': 'TextEdit', 'WADMKC': 'TextEdit', 'WADMKD': 'TextEdit', 'WADMKK': 'TextEdit', 'WADMPR': 'TextEdit', 'WIADKC': 'TextEdit', 'WIADKK': 'TextEdit', 'WIADPR': 'TextEdit', 'WIADKD': 'TextEdit', 'SHAPE_Leng': 'TextEdit', 'SHAPE_Area': 'TextEdit', '-Field1': 'TextEdit', '-Field2': 'TextEdit', '-Field3': 'TextEdit', '-Field4': 'TextEdit', '-Field5': 'TextEdit', '-Field6': 'TextEdit', });
lyr_RBI50K_KOTABANDARLAMPUNG_KUGI50_20221231DANAU_AR_50K_3.set('fieldImages', {'OBJECTID': 'TextEdit', 'NAMOBJ': 'TextEdit', 'FCODE': 'TextEdit', 'REMARK': 'TextEdit', 'METADATA': 'TextEdit', 'SRS_ID': 'TextEdit', 'CRH': 'TextEdit', 'FNGAIR': 'ValueMap', 'OTODAN': 'ValueMap', 'QUAAR': 'ValueMap', 'SDN': 'ValueMap', 'TIPTYP': 'ValueMap', 'VLCSDN': 'TextEdit', 'VOLTAP': 'TextEdit', 'DTA': 'TextEdit', 'KPTS': 'TextEdit', 'LAYER': 'TextEdit', 'SHAPE_Length': 'TextEdit', 'SHAPE_Area': 'TextEdit', });
lyr_RBI50K_KOTABANDARLAMPUNG_KUGI50_20221231PESISIR_AR_50K_4.set('fieldImages', {'OBJECTID': '', 'NAMOBJ': '', 'FCODE': '', 'REMARK': '', 'METADATA': '', 'SRS_ID': '', 'TIPPSS': 'ValueMap', 'STAPSS': 'ValueMap', 'LAYER': '', 'SHAPE_Length': '', 'SHAPE_Area': '', });
lyr_RBI50K_KOTABANDARLAMPUNG_KUGI50_20221231TAMBAK_AR_50K_5.set('fieldImages', {'OBJECTID': 'TextEdit', 'NAMOBJ': 'TextEdit', 'FCODE': 'TextEdit', 'REMARK': 'TextEdit', 'METADATA': 'TextEdit', 'SRS_ID': 'TextEdit', 'KDTTMB': 'ValueMap', 'PNGTMB': 'ValueMap', 'LAYER': 'TextEdit', 'SHAPE_Length': 'TextEdit', 'SHAPE_Area': 'TextEdit', });
lyr_RBI50K_KOTABANDARLAMPUNG_KUGI50_20221231DERMAGA_AR_50K_6.set('fieldImages', {'OBJECTID': 'TextEdit', 'NAMOBJ': 'TextEdit', 'FCODE': 'TextEdit', 'REMARK': 'TextEdit', 'METADATA': 'TextEdit', 'SRS_ID': 'TextEdit', 'FGSRDM': 'ValueMap', 'KSTDRM': 'TextEdit', 'OPERTR': 'TextEdit', 'PMLDRM': 'TextEdit', 'STRDRM': 'TextEdit', 'LAYER': 'TextEdit', 'SHAPE_Length': 'TextEdit', 'SHAPE_Area': 'TextEdit', });
lyr_RBI50K_KOTABANDARLAMPUNG_KUGI50_20221231PELABUHAN_AR_50K_7.set('fieldImages', {'OBJECTID': 'TextEdit', 'NAMOBJ': 'TextEdit', 'FCODE': 'TextEdit', 'REMARK': 'TextEdit', 'METADATA': 'TextEdit', 'SRS_ID': 'TextEdit', 'ADMPEL': 'ValueMap', 'ALJPEL': 'TextEdit', 'FGSPEL': 'ValueMap', 'JNSPEL': 'ValueMap', 'KLSPEL': 'ValueMap', 'KMNPEL': 'TextEdit', 'KMXPEL': 'TextEdit', 'KODBPL': 'TextEdit', 'KODPEL': 'TextEdit', 'KONKON': 'ValueMap', 'LAMPEL': 'TextEdit', 'NAMPEL': 'TextEdit', 'PJAPEL': 'TextEdit', 'SRPPEL': 'TextEdit', 'STPPEL': 'TextEdit', 'DEEPAR': 'TextEdit', 'LAYER': 'TextEdit', 'SHAPE_Length': 'TextEdit', 'SHAPE_Area': 'TextEdit', });
lyr_RBI50K_KOTABANDARLAMPUNG_KUGI50_20221231HUTANLAHANRENDAH_AR_50K_8.set('fieldImages', {'OBJECTID': 'TextEdit', 'NAMOBJ': 'TextEdit', 'FCODE': 'TextEdit', 'REMARK': 'TextEdit', 'METADATA': 'TextEdit', 'SRS_ID': 'TextEdit', 'TKTHLR': 'ValueMap', 'LAYER': 'TextEdit', 'SHAPE_Length': 'TextEdit', 'SHAPE_Area': 'TextEdit', });
lyr_RBI50K_KOTABANDARLAMPUNG_KUGI50_20221231GARISPANTAI_LN_50K_9.set('fieldImages', {'OBJECTID': 'TextEdit', 'NAMOBJ': 'TextEdit', 'FCODE': 'TextEdit', 'REMARK': 'TextEdit', 'METADATA': 'TextEdit', 'SRS_ID': 'TextEdit', 'DTMVER': 'ValueMap', 'KARGPN': 'ValueMap', 'TIPGPN': 'ValueMap', 'KODGPN': 'TextEdit', 'SHAPE_Length': 'TextEdit', });
lyr_RBI50K_KOTABANDARLAMPUNG_KUGI50_20221231SUNGAI_LN_50K_10.set('fieldImages', {'OBJECTID': 'TextEdit', 'NAMOBJ': 'TextEdit', 'FCODE': 'TextEdit', 'REMARK': 'TextEdit', 'METADATA': 'TextEdit', 'SRS_ID': 'TextEdit', 'ADATGL': 'ValueMap', 'DMAX': 'TextEdit', 'FNGAIR': 'ValueMap', 'JNSSNG': 'ValueMap', 'KLSSNG': 'ValueMap', 'LTKSGI': 'ValueMap', 'NAMWS': 'TextEdit', 'STATUS': 'TextEdit', 'UKRSGI': 'ValueMap', 'WMAX': 'TextEdit', 'DBTMXS': 'TextEdit', 'NAMDAS': 'TextEdit', 'Keterangan': 'TextEdit', 'Panjang': 'TextEdit', 'SHAPE_Length': 'TextEdit', });
lyr_RBI50K_KOTABANDARLAMPUNG_KUGI50_20221231LAUT_AR_50K_exBabel_11.set('fieldImages', {'OBJECTID': 'TextEdit', 'NAMOBJ': 'TextEdit', 'FCODE': 'TextEdit', 'REMARK': 'TextEdit', 'METADATA': 'TextEdit', 'SRS_ID': 'TextEdit', 'JNSAIR': 'ValueMap', 'LAYER': 'TextEdit', 'SHAPE_Length': 'TextEdit', 'SHAPE_Area': 'TextEdit', });
lyr_RBI50K_KOTABANDARLAMPUNG_KUGI50_20221231ADMINISTRASI_AR_KABKOTA_1.set('fieldLabels', {'OBJECTID': 'inline label - visible with data', 'NAMOBJ': 'inline label - visible with data', 'FCODE': 'inline label - visible with data', 'REMARK': 'inline label - visible with data', 'METADATA': 'inline label - visible with data', 'SRS_ID': 'inline label - visible with data', 'KDBBPS': 'inline label - visible with data', 'KDCBPS': 'inline label - visible with data', 'KDCPUM': 'inline label - visible with data', 'KDEBPS': 'inline label - visible with data', 'KDEPUM': 'inline label - visible with data', 'KDPBPS': 'inline label - visible with data', 'KDPKAB': 'inline label - visible with data', 'KDPPUM': 'inline label - visible with data', 'LUASWH': 'inline label - visible with data', 'TIPADM': 'inline label - visible with data', 'WADMKC': 'inline label - visible with data', 'WADMKD': 'inline label - visible with data', 'WADMKK': 'inline label - visible with data', 'WADMPR': 'inline label - visible with data', 'WIADKC': 'inline label - visible with data', 'WIADKK': 'inline label - visible with data', 'WIADPR': 'inline label - visible with data', 'WIADKD': 'inline label - visible with data', 'SHAPE_Length': 'inline label - visible with data', 'SHAPE_Area': 'inline label - visible with data', '-Field1': 'inline label - visible with data', '-Field2': 'inline label - visible with data', '-Field3': 'inline label - visible with data', '-Field4': 'inline label - visible with data', '-Field5': 'inline label - visible with data', '-Field6': 'inline label - visible with data', });
lyr_CobaAdminstrs_2.set('fieldLabels', {'OBJECTID': 'inline label - visible with data', 'NAMOBJ': 'inline label - visible with data', 'FCODE': 'inline label - visible with data', 'REMARK': 'inline label - visible with data', 'METADATA': 'inline label - visible with data', 'SRS_ID': 'inline label - visible with data', 'KDBBPS': 'inline label - visible with data', 'KDCBPS': 'inline label - visible with data', 'KDCPUM': 'inline label - visible with data', 'KDEBPS': 'inline label - visible with data', 'KDEPUM': 'inline label - visible with data', 'KDPBPS': 'inline label - visible with data', 'KDPKAB': 'inline label - visible with data', 'KDPPUM': 'inline label - visible with data', 'LUASWH': 'inline label - visible with data', 'TIPADM': 'inline label - visible with data', 'WADMKC': 'inline label - visible with data', 'WADMKD': 'inline label - visible with data', 'WADMKK': 'inline label - visible with data', 'WADMPR': 'inline label - visible with data', 'WIADKC': 'inline label - visible with data', 'WIADKK': 'inline label - visible with data', 'WIADPR': 'inline label - visible with data', 'WIADKD': 'inline label - visible with data', 'SHAPE_Leng': 'inline label - visible with data', 'SHAPE_Area': 'inline label - visible with data', '-Field1': 'inline label - visible with data', '-Field2': 'inline label - visible with data', '-Field3': 'inline label - visible with data', '-Field4': 'inline label - visible with data', '-Field5': 'inline label - visible with data', '-Field6': 'inline label - visible with data', });
lyr_RBI50K_KOTABANDARLAMPUNG_KUGI50_20221231DANAU_AR_50K_3.set('fieldLabels', {'OBJECTID': 'inline label - visible with data', 'NAMOBJ': 'inline label - visible with data', 'FCODE': 'inline label - visible with data', 'REMARK': 'inline label - visible with data', 'METADATA': 'inline label - visible with data', 'SRS_ID': 'inline label - visible with data', 'CRH': 'inline label - visible with data', 'FNGAIR': 'inline label - visible with data', 'OTODAN': 'inline label - visible with data', 'QUAAR': 'inline label - visible with data', 'SDN': 'inline label - visible with data', 'TIPTYP': 'inline label - visible with data', 'VLCSDN': 'inline label - visible with data', 'VOLTAP': 'inline label - visible with data', 'DTA': 'inline label - visible with data', 'KPTS': 'inline label - visible with data', 'LAYER': 'inline label - visible with data', 'SHAPE_Length': 'inline label - visible with data', 'SHAPE_Area': 'inline label - visible with data', });
lyr_RBI50K_KOTABANDARLAMPUNG_KUGI50_20221231PESISIR_AR_50K_4.set('fieldLabels', {'OBJECTID': 'inline label - visible with data', 'NAMOBJ': 'inline label - visible with data', 'FCODE': 'inline label - visible with data', 'REMARK': 'inline label - visible with data', 'METADATA': 'inline label - visible with data', 'SRS_ID': 'inline label - visible with data', 'TIPPSS': 'inline label - visible with data', 'STAPSS': 'inline label - visible with data', 'LAYER': 'inline label - visible with data', 'SHAPE_Length': 'inline label - visible with data', 'SHAPE_Area': 'inline label - visible with data', });
lyr_RBI50K_KOTABANDARLAMPUNG_KUGI50_20221231TAMBAK_AR_50K_5.set('fieldLabels', {'OBJECTID': 'inline label - visible with data', 'NAMOBJ': 'inline label - visible with data', 'FCODE': 'inline label - visible with data', 'REMARK': 'inline label - visible with data', 'METADATA': 'inline label - visible with data', 'SRS_ID': 'inline label - visible with data', 'KDTTMB': 'inline label - visible with data', 'PNGTMB': 'inline label - visible with data', 'LAYER': 'inline label - visible with data', 'SHAPE_Length': 'inline label - visible with data', 'SHAPE_Area': 'inline label - visible with data', });
lyr_RBI50K_KOTABANDARLAMPUNG_KUGI50_20221231DERMAGA_AR_50K_6.set('fieldLabels', {'OBJECTID': 'inline label - visible with data', 'NAMOBJ': 'inline label - visible with data', 'FCODE': 'inline label - visible with data', 'REMARK': 'inline label - visible with data', 'METADATA': 'inline label - visible with data', 'SRS_ID': 'inline label - visible with data', 'FGSRDM': 'inline label - visible with data', 'KSTDRM': 'inline label - visible with data', 'OPERTR': 'inline label - visible with data', 'PMLDRM': 'inline label - visible with data', 'STRDRM': 'inline label - visible with data', 'LAYER': 'inline label - visible with data', 'SHAPE_Length': 'inline label - visible with data', 'SHAPE_Area': 'inline label - visible with data', });
lyr_RBI50K_KOTABANDARLAMPUNG_KUGI50_20221231PELABUHAN_AR_50K_7.set('fieldLabels', {'OBJECTID': 'inline label - visible with data', 'NAMOBJ': 'inline label - visible with data', 'FCODE': 'inline label - visible with data', 'REMARK': 'inline label - visible with data', 'METADATA': 'inline label - visible with data', 'SRS_ID': 'inline label - visible with data', 'ADMPEL': 'inline label - visible with data', 'ALJPEL': 'inline label - visible with data', 'FGSPEL': 'inline label - visible with data', 'JNSPEL': 'inline label - visible with data', 'KLSPEL': 'inline label - visible with data', 'KMNPEL': 'inline label - visible with data', 'KMXPEL': 'inline label - visible with data', 'KODBPL': 'inline label - visible with data', 'KODPEL': 'inline label - visible with data', 'KONKON': 'inline label - visible with data', 'LAMPEL': 'inline label - visible with data', 'NAMPEL': 'inline label - visible with data', 'PJAPEL': 'inline label - visible with data', 'SRPPEL': 'inline label - visible with data', 'STPPEL': 'inline label - visible with data', 'DEEPAR': 'inline label - visible with data', 'LAYER': 'inline label - visible with data', 'SHAPE_Length': 'inline label - visible with data', 'SHAPE_Area': 'inline label - visible with data', });
lyr_RBI50K_KOTABANDARLAMPUNG_KUGI50_20221231HUTANLAHANRENDAH_AR_50K_8.set('fieldLabels', {'OBJECTID': 'inline label - visible with data', 'NAMOBJ': 'inline label - visible with data', 'FCODE': 'inline label - visible with data', 'REMARK': 'inline label - visible with data', 'METADATA': 'inline label - visible with data', 'SRS_ID': 'inline label - visible with data', 'TKTHLR': 'inline label - visible with data', 'LAYER': 'inline label - visible with data', 'SHAPE_Length': 'inline label - visible with data', 'SHAPE_Area': 'inline label - visible with data', });
lyr_RBI50K_KOTABANDARLAMPUNG_KUGI50_20221231GARISPANTAI_LN_50K_9.set('fieldLabels', {'OBJECTID': 'inline label - visible with data', 'NAMOBJ': 'inline label - visible with data', 'FCODE': 'inline label - visible with data', 'REMARK': 'inline label - visible with data', 'METADATA': 'inline label - visible with data', 'SRS_ID': 'inline label - visible with data', 'DTMVER': 'inline label - visible with data', 'KARGPN': 'inline label - visible with data', 'TIPGPN': 'inline label - visible with data', 'KODGPN': 'inline label - visible with data', 'SHAPE_Length': 'inline label - visible with data', });
lyr_RBI50K_KOTABANDARLAMPUNG_KUGI50_20221231SUNGAI_LN_50K_10.set('fieldLabels', {'OBJECTID': 'inline label - visible with data', 'NAMOBJ': 'inline label - visible with data', 'FCODE': 'inline label - visible with data', 'REMARK': 'inline label - visible with data', 'METADATA': 'inline label - visible with data', 'SRS_ID': 'inline label - visible with data', 'ADATGL': 'inline label - visible with data', 'DMAX': 'inline label - visible with data', 'FNGAIR': 'inline label - visible with data', 'JNSSNG': 'inline label - visible with data', 'KLSSNG': 'inline label - visible with data', 'LTKSGI': 'inline label - visible with data', 'NAMWS': 'inline label - visible with data', 'STATUS': 'inline label - visible with data', 'UKRSGI': 'inline label - visible with data', 'WMAX': 'inline label - visible with data', 'DBTMXS': 'inline label - visible with data', 'NAMDAS': 'inline label - visible with data', 'Keterangan': 'inline label - visible with data', 'Panjang': 'inline label - visible with data', 'SHAPE_Length': 'inline label - visible with data', });
lyr_RBI50K_KOTABANDARLAMPUNG_KUGI50_20221231LAUT_AR_50K_exBabel_11.set('fieldLabels', {'OBJECTID': 'inline label - visible with data', 'NAMOBJ': 'inline label - visible with data', 'FCODE': 'inline label - visible with data', 'REMARK': 'inline label - visible with data', 'METADATA': 'inline label - visible with data', 'SRS_ID': 'inline label - visible with data', 'JNSAIR': 'inline label - visible with data', 'LAYER': 'inline label - visible with data', 'SHAPE_Length': 'inline label - visible with data', 'SHAPE_Area': 'inline label - visible with data', });
lyr_RBI50K_KOTABANDARLAMPUNG_KUGI50_20221231LAUT_AR_50K_exBabel_11.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});