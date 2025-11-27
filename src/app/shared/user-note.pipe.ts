import {Pipe, PipeTransform} from "@angular/core";

@Pipe({
    name: 'userNoteIcon',
    standalone: false,
})

export class UserNotePipe implements PipeTransform{
    note:string = ""
    transform(value: number): string {
        if (value<=0.5) {
            this.note = "🌗🌑🌑🌑🌑";
        } else if (value>0.5 && value<=1) {
            this.note = "🌕🌑🌑🌑🌑";
        } else if (value>1 && value<=1.5) {
            this.note = "🌕🌗🌑🌑🌑";
        }else if (value>1.5 && value<=2) {
            this.note = "🌕🌕🌑🌑🌑🌑";
        }else if (value>2 && value<=2.5) {
            this.note = "🌕🌕🌗🌑🌑";
        }else if (value>2.5 && value<=3) {
            this.note = "🌕🌕🌕🌑🌑";
        }else if (value>3 && value<=3.5) {
            this.note = "🌕🌕🌕🌗🌑";
        }else if (value>3.5 && value<=4) {
            this.note = "🌕🌕🌕🌕🌑";
        }else if (value>4 && value<=4.5) {
            this.note = "🌕🌕🌕🌕🌗";
        }else if (value>4.5 && value<=5) {
            this.note = "🌕🌕🌕🌕🌕";
        }
        return this.note;
    }
}
