import CrudPage from "../components/CrudPage";
import { getAllRoutes, createRoute, updateRoute, deleteRoute } from "../services/routeService";
export default function RoutePage() {
  return <CrudPage title="Routes" description="Create, update and remove public transport routes."
    fields={[{name:"name",label:"Route name"}]} columns={[{key:"name",label:"Route name"}]}
    getAll={getAllRoutes} create={createRoute} update={updateRoute} remove={deleteRoute}
    initialForm={{name:""}} />;
}
