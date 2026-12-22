import { siDjango, siPostgresql, siGeopandas, siGdal, siMaplibre, siQgis, siMapbox, siPython } from "simple-icons";
import ToolGroup from "./ToolGroup";

const tools = [
  [siPostgresql, "PostGIS"], [siMaplibre, "MapLibre"], [siQgis, "QGIS"],
  [siGeopandas, "GeoPandas"], [siGdal, "GDAL"], [siDjango, "GeoDjango"],
  [siMapbox, "Mapbox"], [siPython, "Rasterio"],
];

export default function GisTechStack() {
  return <ToolGroup heading="Geospatial" tools={tools} />;
}
