export type Character = { id:string; name:string; role:string; traits:string[]; defaultLook:string };
export type Pools = Record<'scene'|'action'|'wardrobe'|'style'|'camera'|'light'|'quality'|'negative', string[]>;
export const roster: Character[] = [
 {id:'stefan',name:'Stefan',role:'the studio guide',traits:['warm expression','curious eyes','tailored dark coat'],defaultLook:'stylish anthropomorphic raccoon, warm expression, curious eyes, tailored dark coat'},
 {id:'mira',name:'Mira Vale',role:'sky-cartographer',traits:['copper curls','freckled face','utility scarf'],defaultLook:'Mira Vale, copper curls, freckled face, utility scarf'},
 {id:'nox',name:'Nox',role:'night courier',traits:['silver mask','lean silhouette','violet gloves'],defaultLook:'Nox, silver mask, lean silhouette, violet gloves'},
 {id:'aiko',name:'Aiko',role:'garden engineer',traits:['black bob','green overalls','kind gaze'],defaultLook:'Aiko, black bob, green overalls, kind gaze'}
];
export const pools: Pools = {
 scene:['rainy neon alley','sunlit botanical observatory','moonlit rooftop garden','ancient library at blue hour','floating island market','quiet art-deco train carriage'],
 action:['mixing a luminous potion','walking through drifting lanterns','studying a mechanical map','repairing a tiny clockwork bird','resting beside a mirror portal','sketching an impossible city'],
 wardrobe:['tailored travel coat','iridescent rain cape','practical artist apron','ceremonial velvet jacket','soft knit sweater','futuristic explorer suit'],
 style:['cinematic editorial photography','lush watercolor illustration','detailed anime key visual','soft 3D diorama','painterly concept art','graphic novel ink'],
 camera:['wide establishing shot','intimate portrait','three-quarter full-body shot','low-angle hero shot','over-the-shoulder shot'],
 light:['soft window light','electric neon reflections','golden-hour rim light','lantern-lit haze','cool moonlight'],
 quality:['highly detailed','coherent composition','expressive storytelling','texture-rich','carefully composed'],
 negative:['blurry, low resolution, malformed hands, duplicate subject, watermark, text','flat lighting, oversaturated, cropped face, extra limbs','low detail, distorted anatomy, logo, signature']
};
