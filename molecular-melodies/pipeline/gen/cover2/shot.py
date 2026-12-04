import asyncio
from playwright.async_api import async_playwright
from PIL import Image
J=[('evo','MM_Evolution_Part1'),('newt','MM_Physics_Part1'),('acid','MM_Chemistry_Essentials_Part1')]
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch()
        for s,name in J:
            for o,w,h,out in (('P',1080,1920,name+'_cover_9x16.png'),('L',1920,1080,name+'_cover_yt.png')):
                pg=await b.new_page(viewport={'width':w,'height':h})
                await pg.goto(f'file:///home/claude/pt/covers2/cover.html?o={o}&s={s}')
                await pg.wait_for_timeout(900);await pg.screenshot(path=out)
            Image.open(name+'_cover_9x16.png').convert('RGB').save(name+'_cover_9x16.jpg',quality=92)
            Image.open(name+'_cover_yt.png').convert('RGB').resize((1280,720),Image.LANCZOS).save(name+'_cover_youtube.jpg',quality=90)
        await b.close()
asyncio.run(main())
