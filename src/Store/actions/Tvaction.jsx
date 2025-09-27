import axios from "../../Components/templates/Utils/Axios";
import {loadtv} from "../Reducer/Tvslice";
export {removetv} from "../Reducer/Tvslice";

export const asyncloadtv = (id) => async (dispatch, getState) => {
  try {
    const detail = await axios.get(`/tv/${id}`);
    const externalid = await axios.get(`/tv/${id}/external_ids`);
    const recommendation = await axios.get(`/tv/${id}/recommendations`);
    const similar = await axios.get(`/tv/${id}/similar`);
    const videos = await axios.get(`/tv/${id}/videos`);
    const translations = await axios.get(`/tv/${id}/translations`);
    const watchprovider = await axios.get(`/tv/${id}/watch/providers`);
        let theultimatedetails={
            detail:detail.data,
            externalid:externalid.data,
            recommendation:recommendation.data.results,
            similar:similar.data.results,
            videos:videos.data.results.find(m=>m.type === "Trailer"),
            watchprovider:watchprovider.data.results.IT,
            translations:translations.data.translations.map(m=>m.name),
        
        };
        dispatch(loadtv(theultimatedetails))
        console.log(theultimatedetails);

    } catch ( error) {
        console.log("error", error);
        
    }
}