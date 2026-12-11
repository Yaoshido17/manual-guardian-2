const fs=require('fs');
const source=fs.readFileSync('builder.js','utf8');
const marker='  render();if(duplicateWheelsRemoved){';
if(source.split(marker).length!==2)throw new Error('No se encontró el punto de integración exacto en builder.js');
const hook=`  render();
  if(Array.isArray(window.MANUAL_CHAOS_EXPORTS)){
    (async()=>{
      const output=[];
      for(const item of window.MANUAL_CHAOS_EXPORTS){
        const slots=Array.from({length:4},emptySlot);
        slots[0]={character:item.characterFile,wheels:[...item.wheelFiles],covenant:item.pactFile,level:60,exalt:0};
        state={teams:[{name:'Armado recomendado',posse:'',slots}],active:0};
        const preview=await createTeamPreview();
        const card=document.createElement('canvas');card.width=368;card.height=690;
        card.getContext('2d').drawImage(preview,40,190,368,690,0,0,368,690);
        output.push({...item,data:card.toDataURL('image/png')});
      }
      document.getElementById('chaos-export-results').innerHTML=output.map(item=>'<img data-file="'+item.output+'" data-source="'+item.source+'" data-character="'+item.guideTitle+'" src="'+item.data+'">').join('');
      document.body.dataset.chaosExport='done';
    })().catch(error=>{document.body.dataset.chaosExport='error';document.body.dataset.chaosExportError=String(error?.stack||error)});
  }
  if(duplicateWheelsRemoved){`;
fs.writeFileSync('tmp-chaos-builder.js',source.replace(marker,hook));
