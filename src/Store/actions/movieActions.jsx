import axios from "../../Components/templates/Utils/Axios";
import {loadmovie} from "../Reducer/Movieslice";
export {removemovie} from "../Reducer/Movieslice";

export const asyncloadmovie = (id) => async (dispatch, getState) => {
  try {
    const detail = await axios.get(`/movie/${id}`);
    const externalid = await axios.get(`/movie/${id}/external_ids`);
    const recommendation = await axios.get(`/movie/${id}/recommendations`);
    const similar = await axios.get(`/movie/${id}/similar`);
    const videos = await axios.get(`/movie/${id}/videos`);
    const watchprovider = await axios.get(`/movie/${id}/watch/providers`);
        let theultimatedetails={
            detail:detail.data,
            externalid:externalid.data,
            recommendation:recommendation.data.results,
            similar:similar.data.results,
            videos:videos.data.results.find(m=>m.type === "Trailer"),
            watchprovider:watchprovider.data.results.IT,
        
        };
        dispatch(loadmovie(theultimatedetails))
        console.log(theultimatedetails);

    } catch ( error) {
        console.log("error", error);
        
    }
};