import {dimasLook,riniLook} from '../../components/BazaarCast';
import type {Look} from '../../components/BazaarPeople';
export const uniform:Look={...dimasLook,top:'#f7f6ee',trim:'#d7dede',bottoms:'#435873',shoes:'#46474d'};
// Alya wears her dark hair tied back, with a side fringe.
export const alyaLook:Look={...uniform,style:'plain',hair:'#57382f',skin:'#bc825f',shoes:'#555062'};
export const captainLook:Look={...uniform,style:'plain',hair:'#34313b',skin:'#ad7656'};
export const teacherLook:Look={...riniLook,top:'#bd9779',trim:'#9b775f',bottoms:'#776459',skin:'#c88d69',shoes:'#554638'};
