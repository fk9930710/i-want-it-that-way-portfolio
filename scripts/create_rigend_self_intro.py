from reportlab.lib.colors import HexColor
from reportlab.lib.enums import TA_JUSTIFY, TA_LEFT
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.units import mm
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.platypus import Paragraph
from reportlab.pdfgen.canvas import Canvas


OUT = "output/pdf/천영치_자기소개서_RIGEND.pdf"
FONT_KR = "/System/Library/Fonts/Supplemental/AppleGothic.ttf"


def draw_paragraph(canvas, text, style, x, y_top, width):
    paragraph = Paragraph(text, style)
    _, height = paragraph.wrap(width, 250 * mm)
    paragraph.drawOn(canvas, x, y_top - height)
    return y_top - height


def main():
    pdfmetrics.registerFont(TTFont("AppleGothic", FONT_KR))
    width, height = A4
    canvas = Canvas(OUT, pagesize=A4, pageCompression=1)
    canvas.setTitle("천영치 자기소개서 - RIGEND")
    canvas.setAuthor("천영치")

    black = HexColor("#111111")
    gray = HexColor("#696969")
    light = HexColor("#D9D9D6")
    accent = HexColor("#D7FF3F")
    left = 22 * mm
    right = 22 * mm
    content_width = width - left - right

    canvas.setFillColor(accent)
    canvas.rect(0, height - 8 * mm, width, 8 * mm, fill=1, stroke=0)

    canvas.setFillColor(black)
    canvas.setFont("Helvetica-Bold", 9)
    canvas.drawString(left, height - 22 * mm, "RIGEND CREATIVE RECRUITING 2026")
    canvas.setFont("Helvetica-Bold", 29)
    canvas.drawString(left, height - 38 * mm, "AI / 2D / 3D")
    canvas.drawString(left, height - 50 * mm, "GRAPHIC DESIGNER")

    canvas.setFont("AppleGothic", 15)
    canvas.drawString(left, height - 64 * mm, "자기소개서")
    canvas.setFont("AppleGothic", 10.5)
    canvas.setFillColor(gray)
    canvas.drawRightString(width - right, height - 64 * mm, "천영치  |  CHEN YEN-CHI")

    canvas.setStrokeColor(light)
    canvas.setLineWidth(0.7)
    canvas.line(left, height - 71 * mm, width - right, height - 71 * mm)

    canvas.setFillColor(black)
    canvas.setFont("AppleGothic", 8.5)
    canvas.drawString(left, height - 78 * mm, "EDUCATION")
    canvas.drawString(left + 34 * mm, height - 78 * mm, "동국대학교 졸업 예정  |  2026. 08. 20")
    canvas.drawString(left, height - 84 * mm, "VISA")
    canvas.drawString(left + 34 * mm, height - 84 * mm, "D-2 보유  |  졸업 후 D-10 전환 예정")
    canvas.line(left, height - 90 * mm, width - right, height - 90 * mm)

    heading = ParagraphStyle(
        "heading",
        fontName="AppleGothic",
        fontSize=11.5,
        leading=15,
        textColor=black,
        spaceAfter=3 * mm,
    )
    body = ParagraphStyle(
        "body",
        fontName="AppleGothic",
        fontSize=9.4,
        leading=15.3,
        textColor=HexColor("#292929"),
        alignment=TA_JUSTIFY,
        wordWrap="CJK",
    )

    sections = [
        (
            "01  AI, 2D, 3D를 연결하는 디자이너",
            "저는 매체를 구분하기보다 프로젝트에 필요한 방법을 선택하고 연결하는 디자이너입니다. "
            "고등학교에서 그래픽 디자인을 전공하며 Illustrator와 Photoshop을 기반으로 2D 디자인의 기초를 쌓았고, "
            "이후 Blender, After Effects, Premiere Pro, ComfyUI를 활용해 3D, 모션, 합성, 편집과 AI 기반 이미지 제작까지 작업 영역을 확장했습니다. "
            "새로운 기술 자체보다 그것을 어떻게 하나의 일관된 이미지와 제작 과정으로 완성할 수 있는지를 중요하게 생각합니다.",
        ),
        (
            "02  RIGEND에 지원한 이유",
            "RIGEND가 단순한 제작 수행이 아니라 프리프로덕션 단계부터 창의적인 R&amp;D에 참여하고, 능동적으로 아이디어를 공유할 디자이너를 찾고 있다는 점에 끌려 지원했습니다. "
            "저는 AI를 완성 이미지를 대신 만드는 도구로만 사용하지 않습니다. 콘셉트와 장면의 가능성을 탐색하고, 2D 디자인과 3D 제작, 후반 작업으로 이어지는 과정 안에서 결과를 더 정교하게 만드는 도구로 활용합니다. "
            "다양한 제작 방식을 유기적으로 결합하는 저의 태도가 RIGEND의 작업 방식과 잘 맞는다고 생각합니다.",
        ),
        (
            "03  아이디어를 결과물로 완성하는 경험",
            "Moonshine Studio 인턴십에서는 드라마 타이틀 시퀀스의 디렉션과 비주얼 제작을 맡아 콘셉트 개발부터 최종 결과물까지 참여했으며, 해당 작업은 내부 검토를 거쳐 실제 방송에 사용되었습니다. "
            "최근에는 단편영화 《MARK》를 연출하고 편집과 CG를 수행하면서 촬영 이전의 시각 개발부터 후반 제작까지 전체 흐름을 직접 관리했습니다. "
            "또한 AI 콘셉트 디자인, 스토리보드, 영상 생성과 AI 후반 제작 실험을 이어가며 새로운 방법을 실제 제작 환경에 적용하고 있습니다.",
        ),
        (
            "04  기여하고 싶은 방향",
            "저는 정해진 지시를 기다리기보다 작업의 목적을 이해하고 시각적 대안을 제안하며, 맡은 프로젝트를 끝까지 책임지고 완성할 수 있습니다. "
            "RIGEND에서 뮤직비디오, 광고와 다양한 영상 프로젝트에 참여해 저만의 시각 언어를 더욱 발전시키고 싶습니다. "
            "동시에 AI, 2D, 3D를 자유롭게 오가며 아이디어를 높은 완성도의 이미지로 구현하는 디자이너로 기여하겠습니다.",
        ),
    ]

    y = height - 100 * mm
    for title, copy in sections:
        y = draw_paragraph(canvas, title, heading, left, y, content_width)
        y -= 1.2 * mm
        y = draw_paragraph(canvas, copy, body, left, y, content_width)
        y -= 5.1 * mm

    canvas.setStrokeColor(black)
    canvas.setLineWidth(0.7)
    canvas.line(left, 17 * mm, width - right, 17 * mm)
    canvas.setFillColor(gray)
    canvas.setFont("Helvetica", 7.5)
    canvas.drawString(left, 11 * mm, "PORTFOLIO / AI + 2D + 3D + MOTION + FILM")
    canvas.drawRightString(width - right, 11 * mm, "CHEN YEN-CHI / 2026")

    canvas.save()


if __name__ == "__main__":
    main()
