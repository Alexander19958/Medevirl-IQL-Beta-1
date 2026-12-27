const {app,BrowserWindow}=require('electron');
app.whenReady().then(()=>{const win=new BrowserWindow({icon:__dirname+'/assets/icon.png',title:'Knight of the Kingdom',width:1400,height:850,minWidth:900,minHeight:600,backgroundColor:'#12100e',autoHideMenuBar:true});
win.removeMenu();win.maximize();win.loadFile('launcher.html');
win.webContents.on('before-input-event',(e,i)=>{if(i.type==='keyDown'&&i.key==='F11')win.setFullScreen(!win.isFullScreen())})});
app.on('window-all-closed',()=>app.quit());
